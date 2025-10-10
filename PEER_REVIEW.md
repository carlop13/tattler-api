# Peer Review Log - Sprint 2

This document records the issues identified and solutions implemented during the partial peer review process for Sprint 2. The goal of this process is to ensure code quality, robustness, and adherence to best practices.

---

### **Issue #1: Unhandled Null Pointer on Invalid Restaurant ID**

- **Date Identified:** [La fecha en que lo haces]
- **File:** `controllers/restaurantController.js`
- **Function:** `addReview`

#### **Problem Description**

During a self-review of the `addReview` endpoint, an integration error was identified. The initial implementation did not validate whether the `req.params.id` corresponded to an existing restaurant in the database.

If a `POST` request was sent with an invalid or non-existent restaurant ID, the line `const restaurant = await Restaurant.findById(req.params.id);` would return `null`. The subsequent line, `restaurant.reviews.push(newReview);`, would then attempt to call the `push` method on a `null` object, causing the server to crash with a `TypeError`.

This represents a critical logic error that affects the API's stability.

#### **Solution Implemented**

To resolve this issue, a validation block was added immediately after the database query.

**The implemented solution is as follows:**

1.  After `Restaurant.findById()`, the code now checks if the `restaurant` variable is null.
2.  If it is null (meaning the restaurant was not found), the function immediately returns a **`404 Not Found`** status code with a clear JSON error message: `{ success: false, error: 'Restaurant not found' }`.
3.  This prevents the server from crashing and provides a proper, standard HTTP response to the client, indicating that the requested resource does not exist.

This change significantly improves the endpoint's error handling and overall robustness.