
/* ========================================
   COCOA BLISS BAKERY
   Dessert Data Module
======================================== */

// Get dessert information from the JSON file
export async function getDesserts() {
    try {
        const response = await fetch('data/desserts.json');

        if (!response.ok) {
            throw new Error('Could not load dessert data.');
        }

        const desserts = await response.json();

        return desserts;

    } catch (error) {
        console.error('Error loading desserts:', error);
        throw error;
    }
}
