sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/core/UIComponent"
], (Controller, UIComponent) => {
  "use strict";

  return Controller.extend("hostelfeemanagement.controller.App", {
      onInit() {
      },

      onViewPaymentHistory() {
          console.log("onViewPaymentHistory called");
          try {
              const oRouter = this.getOwnerComponent().getRouter();
              console.log("Router:", oRouter);
              oRouter.navTo("view1");
              console.log("Navigation to view1 initiated");
          } catch (error) {
              console.error("Navigation error:", error);
              sap.m.MessageToast.show("Navigation failed: " + error.message);
          }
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