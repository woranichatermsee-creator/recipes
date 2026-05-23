const functions = require("firebase-functions");
const admin = require("firebase-admin");
admin.initializeApp();

exports.notifyFavorite = functions.firestore
    .document("recipes/{recipeId}")
    .onUpdate(async (change, context) => {
        const newValue = change.after.data();
        const previousValue = change.before.data();

        // If the favorites array length increased
        if (newValue.favorites.length > previousValue.favorites.length) {
            console.log("New favorite detected for recipe: ", newValue.title);
            
            // Logic to send FCM (Push) or create a notification document in Firestore
            // e.g. admin.messaging().sendToDevice(authorToken, payload);
        }
    });