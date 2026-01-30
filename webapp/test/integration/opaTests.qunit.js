/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["hostelfeemanagement/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
