// scripts/import_csv.js

/**
 * Script para importar datos de restaurantes desde un archivo CSV a una base de datos MongoDB.
 * * Uso: node scripts/import_csv.js
 * * El script se conecta a una instancia local de MongoDB, lee el archivo `data/restaurants.csv`,
 * transforma cada fila en un documento JSON con la estructura definida y lo inserta en la
 * colección `restaurants` de la base de datos `tattler_db`.
 */

const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse');
const { MongoClient } = require('mongodb');

// --- Configuración ---
const MONGO_URI = 'mongodb://localhost:27017';
const DATABASE_NAME = 'tattler_db';
const COLLECTION_NAME = 'restaurants';
const CSV_FILE_PATH = path.join(__dirname, '..', 'data', 'restaurants.csv');
// --------------------

// Función principal asíncrona para manejar la importación
async function importData() {
    const client = new MongoClient(MONGO_URI);
    let records = [];

    console.log('Iniciando el proceso de importación...');

    const parser = fs.createReadStream(CSV_FILE_PATH)
        .pipe(parse({
            columns: true, // La primera fila del CSV es el encabezado
            delimiter: ',',
            trim: true
        }));

    try {
        await client.connect();
        console.log('Conectado exitosamente a MongoDB.');

        const database = client.db(DATABASE_NAME);
        const collection = database.collection(COLLECTION_NAME);

        // Limpiar la colección antes de importar para evitar duplicados
        await collection.deleteMany({});
        console.log(`Colección '${COLLECTION_NAME}' limpiada.`);

        for await (const record of parser) {
            // Transformar la fila del CSV al schema de MongoDB
            const restaurantDocument = {
                restaurant_id: record.restaurant_id,
                name: record.name,
                cuisine: record.cuisine,
                borough: record.borough,
                address: {
                    building: record.building,
                    street: record.street,
                    zipcode: record.zipcode,
                    coord: [parseFloat(record.coord_lon), parseFloat(record.coord_lat)]
                },
                grades: [], // Dejamos grades y comments vacíos para ser llenados por la app
                comments: []
            };
            records.push(restaurantDocument);
        }

        if (records.length > 0) {
            const result = await collection.insertMany(records);
            console.log(`${result.insertedCount} documentos fueron insertados exitosamente.`);
        } else {
            console.log('No se encontraron registros en el archivo CSV para importar.');
        }

    } catch (error) {
        console.error('Ocurrió un error durante la importación:', error);
    } finally {
        await client.close();
        console.log('Conexión con MongoDB cerrada.');
    }
}

// Ejecutar la función de importación
importData();
