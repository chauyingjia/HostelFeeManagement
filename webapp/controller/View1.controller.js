sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/routing/History",
    "sap/ui/core/HTML",
    "sap/m/MessageBox"
], (Controller, UIComponent, JSONModel, History, HTML, MessageBox) => {
    "use strict";

    return Controller.extend("hostelfeemanagement.controller.View1", {
        onInit() {
        },

onNavBack: function () {
            console.log("onNavBack called");
            try {
                // Navigate back to the home page (App dashboard)
                var oRouter = this.getOwnerComponent().getRouter();
                oRouter.navTo("home");
                console.log("Navigation to home page initiated");
            } catch (error) {
                console.error("Navigation error:", error);
                sap.m.MessageToast.show("Navigation failed: " + error.message);
            }
        },

        onMakePayment() {
            // TODO: Implement payment functionality
        },

        onPayFullAmount() {
            // Show payment processing message
            sap.m.MessageToast.show("Processing payment...");
            
            // Simulate payment processing delay
            setTimeout(() => {
                this._showPaymentSuccessDialog();
            }, 1000);
        },

        _showPaymentSuccessDialog() {
            // Show simple success message and update UI
            MessageBox.success("Payment done.", {
                title: "Payment Successfully",
                onClose: () => {
                    this._updatePaymentStatus();
                }
            });
        },

        _updatePaymentStatus() {
            try {
                console.log("Starting payment status update...");
                
                // Update outstanding balance
                const oBalanceControl = this.byId("outstandingBalance");
                if (oBalanceControl) {
                    oBalanceControl.setText("RM 0.00");
                    console.log("Outstanding balance updated");
                }
                
                // Update fee breakdown
                const oHostelFee = this.byId("hostelFeeAmount");
                if (oHostelFee) {
                    oHostelFee.setText("RM 0.00");
                    console.log("Hostel fee updated");
                }
                
                const oElectricFee = this.byId("electricAmount");
                if (oElectricFee) {
                    oElectricFee.setText("RM 0.00");
                    console.log("Electric fee updated");
                }
                
                const oTotalFee = this.byId("totalAmount");
                if (oTotalFee) {
                    oTotalFee.setText("RM 0.00");
                    console.log("Total fee updated");
                }
                
                // Update pay button
                const oPayButton = this.byId("payButton");
                if (oPayButton) {
                    oPayButton.setText("Payment Completed");
                    oPayButton.setEnabled(false);
                    oPayButton.setType("Default");
                    console.log("Pay button updated");
                }
                
                // Update summary cards
                const oSummaryTotal = this.byId("summaryTotalAmount");
                if (oSummaryTotal) {
                    oSummaryTotal.setText("RM 0.00");
                    console.log("Summary total updated");
                }
                
                const oPendingCount = this.byId("pendingCount");
                if (oPendingCount) {
                    oPendingCount.setText("0");
                    console.log("Pending count updated");
                }
                
                // Update payment history table
                const oTable = this.byId("paymentTable");
                if (oTable) {
                    const aItems = oTable.getItems();
                    if (aItems.length > 0) {
                        const oFirstRow = aItems[0];
                        const aCells = oFirstRow.getCells();
                        if (aCells.length >= 3) {
                            // Update amount
                            aCells[1].setText("0.00");
                            // Update status
                            aCells[2].setText("PAID");
                            aCells[2].setState("Success");
                            console.log("Payment table updated");
                        }
                    }
                }
                
                sap.m.MessageToast.show("Payment completed successfully! All balances updated.");
                console.log("Payment status update completed successfully");
                
            } catch (error) {
                console.error("Error updating payment status:", error);
                sap.m.MessageToast.show("Payment completed, but some displays need manual refresh");
            }
        },

        onViewPaymentDetails(oEvent) {
            // Add debug logging
            console.log("Button clicked!");
            sap.m.MessageToast.show("Button clicked - testing...");
            
            // Get the row data to check payment status
            const oButton = oEvent.getSource();
            const oListItem = oButton.getParent();
            const aCells = oListItem.getCells();
            const oStatusControl = aCells[2]; // Status is in the 3rd cell (index 2)
            const sStatus = oStatusControl.getText(); // ObjectStatus uses getText() method
            
            console.log("Status:", sStatus);
            
            // Only show receipt for PAID transactions
            if (sStatus !== "PAID") {
                sap.m.MessageToast.show("Receipt is only available for paid transactions");
                return;
            }

            // Show simple confirmation first
            sap.m.MessageToast.show("Opening receipt for PAID transaction...");

            // Sample receipt data - you can customize this based on your actual data
            const receiptData = {
                buyerName: "AHMAD FIRDAUS BIN HASSAN",
                buyerId: "UTHM4078901230092405205203222",
                buyerMatricNo: "950823105467",
                orderNo: "",
                status: "PAID",
                source: "ONLINE PAYMENT",
                merchantName: "UNIVERSITI TUN HUSSEIN ONN MALAYSIA",
                receiptDate: "15/12/2025",
                bankReceiptNo: "202329063",
                hostelFee: "600.00",
                electricalCharge: "177.00",
                totalAmount: "777.00",
                referenceNo: "F20241215083021980"
            };

            this._showReceiptDialog(receiptData);
        },

        _showReceiptDialog(receiptData) {
            // Destroy existing dialog if it exists
            if (this._receiptDialog) {
                this._receiptDialog.destroy();
                this._receiptDialog = null;
            }

            // Create the professional receipt dialog
            this._receiptDialog = new sap.m.Dialog({
                title: "Payment Receipt",
                contentWidth: "900px",
                contentHeight: "700px",
                resizable: true,
                draggable: true,
                verticalScrolling: true,
                content: [
                    new sap.m.VBox({
                        class: "receipt-container",
                        items: [
                            // Header with university info and official receipt
                            new sap.m.HBox({
                                justifyContent: "SpaceBetween",
                                alignItems: "Start",
                                class: "receipt-header",
                                items: [
                                    new sap.m.HBox({
                                        alignItems: "Start",
                                        items: [
                                            new sap.m.Image({
                                                src: "sap-icon://university",
                                                height: "60px",
                                                width: "60px",
                                                class: "receipt-logo"
                                            }),
                                            new sap.m.VBox({
                                                items: [
                                                    new sap.m.Title({
                                                        text: "UNIVERSITI TUN HUSSEIN ONN",
                                                        level: "H2",
                                                        class: "university-name"
                                                    }),
                                                    new sap.m.Title({
                                                        text: "MALAYSIA",
                                                        level: "H3",
                                                        class: "university-name"
                                                    }),
                                                    new sap.m.Text({
                                                        text: "Parit Raja, Batu Pahat, Johor, Malaysia",
                                                        class: "university-address"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    new sap.m.VBox({
                                        class: "receipt-type",
                                        items: [
                                            new sap.m.Title({
                                                text: "OFFICIAL",
                                                level: "H2",
                                                class: "official-text"
                                            }),
                                            new sap.m.Title({
                                                text: "RECEIPT",
                                                level: "H2",
                                                class: "official-text"
                                            })
                                        ]
                                    })
                                ]
                            }),
                            
                            // Contact information
                            new HTML({
                                content: "<hr style='margin: 16px 0; border: 1px solid #ddd;'>"
                            }),
                            new sap.m.Text({
                                text: "Telephone : +607 - 4564000 Fax : +607 - 4536060 Email : pro@uthm.edu.my Website : www.uthm.edu.my",
                                class: "contact-info"
                            }),
                            new HTML({
                                content: "<hr style='margin: 16px 0; border: 1px solid #ddd;'>"
                            }),
                            
                            // Transaction Details
                            new sap.m.Title({
                                text: "TRANSACTION DETAILS",
                                level: "H3",
                                class: "section-title"
                            }),
                            new sap.m.VBox({
                                class: "transaction-details",
                                items: [
                                    new sap.m.HBox({
                                        justifyContent: "SpaceBetween",
                                        items: [
                                            new sap.m.VBox({
                                                items: [
                                                    new sap.m.Text({
                                                        text: "BUYER NAME:",
                                                        class: "label-text"
                                                    }),
                                                    new sap.m.Text({
                                                        text: receiptData.buyerName,
                                                        class: "value-text"
                                                    })
                                                ]
                                            }),
                                            new sap.m.VBox({
                                                items: [
                                                    new sap.m.Text({
                                                        text: "BUYER:",
                                                        class: "label-text"
                                                    }),
                                                    new sap.m.Text({
                                                        text: receiptData.buyerId,
                                                        class: "value-text"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    new HTML({
                                        content: "<div style='margin: 12px 0;'></div>"
                                    }),
                                    new sap.m.HBox({
                                        justifyContent: "SpaceBetween", 
                                        items: [
                                            new sap.m.VBox({
                                                items: [
                                                    new sap.m.Text({
                                                        text: "BUYER ID:",
                                                        class: "label-text"
                                                    }),
                                                    new sap.m.Text({
                                                        text: receiptData.buyerMatricNo,
                                                        class: "value-text"
                                                    })
                                                ]
                                            }),
                                            new sap.m.VBox({
                                                items: [
                                                    new sap.m.Text({
                                                        text: "ORDER NO.:",
                                                        class: "label-text"
                                                    }),
                                                    new sap.m.Text({
                                                        text: receiptData.orderNo || "",
                                                        class: "value-text"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    new HTML({
                                        content: "<div style='margin: 12px 0;'></div>"
                                    }),
                                    new sap.m.HBox({
                                        justifyContent: "SpaceBetween",
                                        items: [
                                            new sap.m.VBox({
                                                items: [
                                                    new sap.m.Text({
                                                        text: "TRANSACTION STATUS:",
                                                        class: "label-text"
                                                    }),
                                                    new sap.m.Text({
                                                        text: receiptData.status,
                                                        class: "value-text paid-status"
                                                    })
                                                ]
                                            }),
                                            new sap.m.VBox({
                                                items: [
                                                    new sap.m.Text({
                                                        text: "SOURCE:",
                                                        class: "label-text"
                                                    }),
                                                    new sap.m.Text({
                                                        text: receiptData.source,
                                                        class: "value-text"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    new HTML({
                                        content: "<div style='margin: 12px 0;'></div>"
                                    }),
                                    new sap.m.HBox({
                                        justifyContent: "SpaceBetween",
                                        items: [
                                            new sap.m.VBox({
                                                items: [
                                                    new sap.m.Text({
                                                        text: "MERCHANT NAME:",
                                                        class: "label-text"
                                                    }),
                                                    new sap.m.Text({
                                                        text: "UNIVERSITI TUN HUSSEIN ONN MALAYSIA",
                                                        class: "value-text"
                                                    })
                                                ]
                                            }),
                                            new sap.m.VBox({
                                                items: [
                                                    new sap.m.Text({
                                                        text: "RECEIPT DATE:",
                                                        class: "label-text"
                                                    }),
                                                    new sap.m.Text({
                                                        text: receiptData.receiptDate,
                                                        class: "value-text"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    new HTML({
                                        content: "<div style='margin: 12px 0;'></div>"
                                    }),
                                    new sap.m.HBox({
                                        justifyContent: "End",
                                        items: [
                                            new sap.m.VBox({
                                                items: [
                                                    new sap.m.Text({
                                                        text: "BANK RECEIPT NO.:",
                                                        class: "label-text"
                                                    }),
                                                    new sap.m.Text({
                                                        text: receiptData.bankReceiptNo,
                                                        class: "value-text"
                                                    })
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            }),
                            
                            // Payment Details Table
                            new sap.m.Title({
                                text: "PAYMENT DETAILS",
                                level: "H3",
                                class: "section-title"
                            }),
                            new sap.m.Table({
                                class: "payment-table",
                                columns: [
                                    new sap.m.Column({
                                        width: "15%",
                                        header: new sap.m.Text({
                                            text: "NO",
                                            class: "table-header"
                                        })
                                    }),
                                    new sap.m.Column({
                                        width: "55%",
                                        header: new sap.m.Text({
                                            text: "DESCRIPTION",
                                            class: "table-header"
                                        })
                                    }),
                                    new sap.m.Column({
                                        width: "30%",
                                        hAlign: "End",
                                        header: new sap.m.Text({
                                            text: "AMOUNT (RM)",
                                            class: "table-header"
                                        })
                                    })
                                ],
                                items: [
                                    new sap.m.ColumnListItem({
                                        cells: [
                                            new sap.m.Text({
                                                text: "1",
                                                class: "table-cell"
                                            }),
                                            new sap.m.Text({
                                                text: "HOSTEL FEE",
                                                class: "table-cell"
                                            }),
                                            new sap.m.Text({
                                                text: receiptData.hostelFee,
                                                class: "table-cell table-amount"
                                            })
                                        ]
                                    }),
                                    new sap.m.ColumnListItem({
                                        cells: [
                                            new sap.m.Text({
                                                text: "2",
                                                class: "table-cell"
                                            }),
                                            new sap.m.Text({
                                                text: "JB HOSTEL ELECTRICAL CHARGE",
                                                class: "table-cell"
                                            }),
                                            new sap.m.Text({
                                                text: receiptData.electricalCharge,
                                                class: "table-cell table-amount"
                                            })
                                        ]
                                    }),
                                    new sap.m.ColumnListItem({
                                        cells: [
                                            new sap.m.Text({
                                                text: "",
                                                class: "table-cell"
                                            }),
                                            new sap.m.Text({
                                                text: "TOTAL AMOUNT",
                                                class: "table-cell table-total"
                                            }),
                                            new sap.m.Text({
                                                text: receiptData.totalAmount,
                                                class: "table-cell table-total table-amount"
                                            })
                                        ]
                                    })
                                ]
                            }),
                            
                            // Signature section
                            new HTML({
                                content: "<div style='margin-top: 50px; text-align: center;'><div style='margin: 20px 0;'>____________________________________________________</div></div>"
                            }),
                            new sap.m.Text({
                                text: "ABU BAKAR BIN MOHD SALLEH@AHMAD BENDAHARI",
                                class: "signature-name"
                            }),
                            new sap.m.Text({
                                text: "UNIVERSITI TUN HUSSEIN ONN MALAYSIA",
                                class: "signature-title"
                            }),
                            
                            // Reference number
                            new HTML({
                                content: "<div style='margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;'></div>"
                            }),
                            new sap.m.Text({
                                text: "Reference No:",
                                class: "ref-label"
                            }),
                            new sap.m.Text({
                                text: receiptData.referenceNo,
                                class: "ref-value"
                            })
                        ]
                    })
                ],
                beginButton: new sap.m.Button({
                    text: "Download PDF",
                    type: "Emphasized",
                    press: () => {
                        sap.m.MessageToast.show("PDF download feature coming soon");
                    }
                }),
                endButton: new sap.m.Button({
                    text: "Close",
                    press: () => {
                        this._receiptDialog.close();
                    }
                })
            });

            this.getView().addDependent(this._receiptDialog);
            this._receiptDialog.open();
        }
    });
});