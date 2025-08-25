var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_BDY_STOCK_1 = new ol.format.GeoJSON();
var features_BDY_STOCK_1 = format_BDY_STOCK_1.readFeatures(json_BDY_STOCK_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BDY_STOCK_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BDY_STOCK_1.addFeatures(features_BDY_STOCK_1);
var lyr_BDY_STOCK_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BDY_STOCK_1, 
                style: style_BDY_STOCK_1,
                popuplayertitle: 'BDY_STOCK',
                interactive: true,
    title: 'BDY_STOCK<br />\
    <img src="styles/legend/BDY_STOCK_1_0.png" /> MINE PILE<br />\
    <img src="styles/legend/BDY_STOCK_1_1.png" /> MINE YEAR<br />\
    <img src="styles/legend/BDY_STOCK_1_2.png" /> STOCK PILE<br />\
    <img src="styles/legend/BDY_STOCK_1_3.png" /> STOCK YEAR<br />\
    <img src="styles/legend/BDY_STOCK_1_4.png" /> <br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_BDY_STOCK_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_BDY_STOCK_1];
lyr_BDY_STOCK_1.set('fieldAliases', {'Id': 'Id', 'ID_STOCK': 'ID_STOCK', 'Keterangan': 'Keterangan', 'LUAS': 'LUAS', 'AGT\'2025': 'AGT\'2025', 'VOL_JUL': 'VOL_JUL', });
lyr_BDY_STOCK_1.set('fieldImages', {'Id': 'Range', 'ID_STOCK': 'TextEdit', 'Keterangan': 'TextEdit', 'LUAS': 'TextEdit', 'AGT\'2025': 'TextEdit', 'VOL_JUL': 'TextEdit', });
lyr_BDY_STOCK_1.set('fieldLabels', {'Id': 'no label', 'ID_STOCK': 'inline label - always visible', 'Keterangan': 'no label', 'LUAS': 'no label', 'AGT\'2025': 'no label', 'VOL_JUL': 'inline label - always visible', });
lyr_BDY_STOCK_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});