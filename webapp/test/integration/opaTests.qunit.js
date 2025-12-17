/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["provisionreporting/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
