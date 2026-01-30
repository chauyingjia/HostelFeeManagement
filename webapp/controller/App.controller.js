sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/core/UIComponent"
], (Controller, UIComponent) => {
  "use strict";

  return Controller.extend("hostelfeemanagement.controller.App", {
      onInit() {
      },

      onViewPaymentHistory() {
          UIComponent.getRouterFor(this).navTo("view1");
      },

      onViewMaintenance() {
          // TODO: Navigate to maintenance page
      },

      onViewRoomAvailability() {
          // TODO: Navigate to room availability page
      },

      onViewCheckIn() {
          // TODO: Navigate to check-in page
      }
  });
});