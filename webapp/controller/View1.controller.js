sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent"
], (Controller, UIComponent) => {
    "use strict";

    return Controller.extend("hostelfeemanagement.controller.View1", {
        onInit() {
        },

        onNavBack() {
            UIComponent.getRouterFor(this).navTo("app");
        },

        onMakePayment() {
            // TODO: Implement payment functionality
        },

        onPayFullAmount() {
            // TODO: Implement payment processing
        }
    });
});