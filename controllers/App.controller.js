sap.ui.define([
    "sap/ui/core/mvc/Controller",

    
    
], function (Controller) {
    "use strict";

    return Controller.extend("anteric.training.controllers.App", {

        /**
         * Called when the controller is instantiated.
         */
        onInit: function () {
            // Initialization logic
            console.log("App Controller Initialized");
        },

        /**
         * Called when the view is rendered (after rendering).
         */
        onAfterRendering: function () {
            // Post-rendering logic
            console.log("View Rendered");
        },

        /**
         * Called when the view is about to be rendered.
         */
        onBeforeRendering: function () {
            // Logic before rendering
        },

        /**
         * Called when the controller is destroyed.
         */
        onExit: function () {
            // Cleanup code
            console.log("Controller Destroyed");
        }

    });
});
