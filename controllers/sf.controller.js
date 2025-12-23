// sap.ui.define([
//     "sap/ui/core/mvc/Controller",
//     "sap/ui/model/json/JSONModel",
//     "sap/ui/core/Fragment",
//     "sap/m/MessageToast",
//     "sap/m/MessageBox",
//      "sap/ui/core/Fragment",
//     "sap/ui/model/Filter",
//     "sap/ui/model/FilterOperator"

    
// ], function (Controller, JSONModel, Fragment, MessageToast, MessageBox,Filter, FilterOperator) {
//     "use strict";

//     return Controller.extend("anteric.training.controllers.sf", {

//         onInit: function () {
//             var oModel = new JSONModel();
//             oModel.loadData("model/Details.json");
//             this.getView().setModel(oModel);
//         },

      
//         onF4Open: function () {
//             var oView = this.getView();

//             if (!this._oCityDialog) {
//                 this._oCityDialog = Fragment.load({
//                     id: oView.getId(),
//                     name: "anteric.training.Views.fragment.city",
//                     controller: this
//                 }).then(function (oDialog) {
//                     oView.addDependent(oDialog);
//                     return oDialog;
//                 });
//             }

//             this._oCityDialog.then(function (oDialog) {
//                 oDialog.open();
//             });
//         },

//         onValueHelpDialogClose: function (oEvent) {
//             var oSelected = oEvent.getParameter("selectedItem");
//             var oInput = this.byId("idCityInput");

//             if (!oSelected) {
//                 oInput.resetProperty("value");
//                 return;
//             }
//             oInput.setValue(oSelected.getTitle());
//         },

     

//         onHelpOpen: function () {
//             var oView = this.getView();

//             if (!this._oCountryDialog) {
//                 this._oCountryDialog = Fragment.load({
//                     id: oView.getId(),
//                     name: "anteric.training.Views.fragment.country",
//                     controller: this
//                 }).then(function (oDialog) {
//                     oView.addDependent(oDialog);
//                     return oDialog;
//                 });
//             }

//             this._oCountryDialog.then(function (oDialog) {
//                 oDialog.open();
//             });
//         },

//         onValueHelpDialogClose1: function (oEvent) {
//             var oSelected = oEvent.getParameter("selectedItem");
//             var oInput = this.byId("idCountryInput");

//             if (!oSelected) {
//                 oInput.resetProperty("value");
//                 return;
//             }
//             oInput.setValue(oSelected.getTitle());
//         },

    
   
      
//         onF4Open2: function () {
//             var oView = this.getView();

//             if (!this._oStatesDialog2) {
//                 this._oStatesDialog2 = Fragment.load({
//                     id: oView.getId(),
//                     name: "anteric.training.Views.fragment.state",
//                     controller: this
//                 }).then(function (oDialog) {
//                     oView.addDependent(oDialog);
//                     return oDialog;
//                 });
//             }

//             this._oStatesDialog2.then(function (oDialog) {
//                 oDialog.open();
//             });
//         },

//         onValueHelpDialogClose2: function (oEvent) {
//             var oSelected = oEvent.getParameter("selectedItem");
//             var oInput = this.byId("idstatesInput");

//             if (!oSelected) {
//                 oInput.resetProperty("value");
//                 return;
//             }
//             oInput.setValue(oSelected.getTitle());
//         },

     

//         onHelpOpen1: function () {
//             var oView = this.getView();

//             if (!this._oUniversityDialog) {
//                 this._oUniversityDialog = Fragment.load({
//                     id: oView.getId(),
//                     name: "anteric.training.Views.fragment.University",
//                     controller: this
//                 }).then(function (oDialog) {
//                     oView.addDependent(oDialog);
//                     return oDialog;
//                 });
//             }

//             this._oUniversityDialog.then(function (oDialog) {
//                 oDialog.open();
//             });
//         },

//         onValueHelpDialogClose3: function (oEvent) {
//             var oSelected = oEvent.getParameter("selectedItem");
//             var oInput = this.byId("idUniversityInput");

//             if (!oSelected) {
//                 oInput.resetProperty("value");
//                 return;
//             }
//             oInput.setValue(oSelected.getTitle());
//         },


sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/Fragment",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (Controller, JSONModel, Fragment, Filter, FilterOperator, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend("anteric.training.controllers.sf", {

        onInit: function () {
            var oModel = new JSONModel();
            oModel.loadData("model/Details.json");
            this.getView().setModel(oModel);
        },

        /* ================= VALUE HELP OPEN ================= */

        onF4Open: function () {
            this._openDialog("anteric.training.Views.fragment.city", "_oCityDialog");
        },

        onHelpOpen: function () {
            this._openDialog("anteric.training.Views.fragment.country", "_oCountryDialog");
        },

        onF4Open2: function () {
            this._openDialog("anteric.training.Views.fragment.state", "_oStateDialog");
        },

        onHelpOpen1: function () {
            this._openDialog("anteric.training.Views.fragment.university", "_oUniversityDialog");
        },

        _openDialog: function (sFragment, sDialogVar) {
            var oView = this.getView();

            if (!this[sDialogVar]) {
                this[sDialogVar] = Fragment.load({
                    id: oView.getId(),
                    name: sFragment,
                    controller: this
                }).then(function (oDialog) {
                    oView.addDependent(oDialog);
                    return oDialog;
                });
            }

            this[sDialogVar].then(function (oDialog) {
                oDialog.open();
            });
        },

        /* ================= SEARCH ================= */

        _filterDialog: function (oEvent, sDialogId) {
            var sValue = oEvent.getParameter("value");
            var oDialog = this.byId(sDialogId);

            var aFilters = [];
            if (sValue) {
                aFilters.push(new Filter("name", FilterOperator.Contains, sValue));
            }

            oDialog.getBinding("items").filter(aFilters);
        },

        onSearchCity: function (oEvent) {
            this._filterDialog(oEvent, "idF4Dialog");
        },

        onSearchCountry: function (oEvent) {
            this._filterDialog(oEvent, "idF4Dialog1");
        },

        onSearchStates: function (oEvent) {
            this._filterDialog(oEvent, "idF4Dialog2");
        },

        onSearchUniversity: function (oEvent) {
            this._filterDialog(oEvent, "idF4Dialog3");
        },

        /* ================= CLOSE ================= */

        onValueHelpDialogClose: function (oEvent) {
            this.byId("idCityInput").setValue(oEvent.getParameter("selectedItem")?.getTitle() || "");
        },

        onValueHelpDialogClose1: function (oEvent) {
            this.byId("idCountryInput").setValue(oEvent.getParameter("selectedItem")?.getTitle() || "");
        },

        onValueHelpDialogClose2: function (oEvent) {
            this.byId("idstatesInput").setValue(oEvent.getParameter("selectedItem")?.getTitle() || "");
        },

        onValueHelpDialogClose3: function (oEvent) {
            this.byId("idUniversityInput").setValue(oEvent.getParameter("selectedItem")?.getTitle() || "");
        },

/* ================= SUBMIT ================= */

onSubmit: function () {
    if (this.validateAllFields()) {
        MessageToast.show("Form Submitted Successfully!");
    } else {
        MessageBox.error("Please correct errors before submitting.");
    }
},

onPhoneChange: function (oEvent) {
            var input = oEvent.getSource();
            var value = input.getValue().replace(/\D/g, "");

            input.setValue(value);

            if (value.length !== 10) {
                input.setValueState("Error");
                input.setValueStateText("Phone number must be exactly 10 digits");
            } else {
                input.setValueState("None");
            }
        },

        onEmailChange: function (oEvent) {
            var input = oEvent.getSource();
            var value = input.getValue();

            var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(value)) {
                input.setValueState("Error");
                input.setValueStateText("Enter valid email address");
            } else {
                input.setValueState("None");
            }
        },

        onpincodeChange: function (oEvent) {
            var input = oEvent.getSource();
            var value = input.getValue().replace(/\D/g, "");

            input.setValue(value);

            if (value.length !== 6) {
                input.setValueState("Error");
                input.setValueStateText("Pincode must be exactly 6 digits");
            } else {
                input.setValueState("None");
            }
        },

        onTenthPercentageChange: function (oEvent) {
            var input = oEvent.getSource();
            var value = input.getValue().trim();

            var percentRegex = /^(100(\.0+)?%|[0-9]{1,2}(\.[0-9]+)?%)$/;

            if (!percentRegex.test(value)) {
                input.setValueState("Error");
                input.setValueStateText("Enter valid percentage (e.g., 85%)");
            } else {
                input.setValueState("None");
            }
        },

        onNameValidate: function (oEvent) {
            var input = oEvent.getSource();
            var value = input.getValue();

            if (!/^[A-Za-z\s]+$/.test(value)) {
                input.setValueState("Error");
                input.setValueStateText("Only alphabets allowed");
            } else {
                input.setValueState("None");
            }
        },

        validateAllFields: function () {

            var that = this;
            var isValid = true;

            function check(id, type, message) {
                var oInput = that.byId(id);
                if (!oInput) return; 

                var value = oInput.getValue().trim();
                var error = "";

                if (type === "string" && !/^[A-Za-z\s]+$/.test(value)) {
                    error = message;
                }
                if (type === "integer" && !/^[0-9]+$/.test(value)) {
                    error = message;
                }
                if (type === "float" && !/^[0-9]*\.?[0-9]+$/.test(value)) {
                    error = message;
                }
                if (type === "required" && value === "") {
                    error = message;
                }

                if (error) {
                    oInput.setValueState("Error");
                    oInput.setValueStateText(error);
                    isValid = false;
                } else {
                    oInput.setValueState("None");
                }
            }

            check("idFirstName", "string", "Enter valid name");
            check("idLastName", "string", "Enter valid name");
            check("idPhone", "integer", "Enter valid phone number");
            check("idEmail", "required", "Email required");
             
            check("idhouseNo", "integer", "House number must be digits only");
            check("idPincode", "integer", "Enter valid pincode");
            check("idCityInput", "string", "Enter valid city");
            check("idCountryInput", "string", "Enter valid country");
            check("idstatesInput", "string", "Enter valid state");
            
            check("idschoolName10", "string", "Enter valid school name");
            check("idintermediate", "string", "Enter valid intermediate name");
            check("iddegree", "string", "Enter valid degree");
            check("idTenthPercent", "float", "Enter valid 10th percentage");
            check("idUniversityInput", "string", "Select university");
            check("idcgpa", "float", "Enter valid CGPA/Percentage");

            return isValid;
        }

    });
});


