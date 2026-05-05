sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.demo.b70sapui5.controller.View2", {
        onInit() {
        },
        onPressBack:function () {
            history.go(-1)
        },
        OnPress:function(){
             this.getOwnerComponent().getRouter().navTo("RouteView1");
        },
        onsubmit:function () {
            var name = this.getView().byId("idIpName").getValue()
            var msg = "Welcome to "+ name
            this.getView().byId("idTxtWelcome").setText(msg)
            this.getView().byId("btncolor").setType("Accept")
            this.getView().byId("idIpName").setValue("")
            this.getView().byId("idIpName").setEnabled(false)
        }

    });
});