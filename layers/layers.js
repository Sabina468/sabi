var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'Река',
                interactive: true,
                title: '<img src="styles/legend/_1.png" /> Река'
            });
var format__2 = new ol.format.GeoJSON();
var features__2 = format__2.readFeatures(json__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__2.addFeatures(features__2);
var lyr__2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__2, 
                style: style__2,
                popuplayertitle: 'Населенные пункты',
                interactive: true,
                title: '<img src="styles/legend/_2.png" /> Населенные пункты'
            });
var format__3 = new ol.format.GeoJSON();
var features__3 = format__3.readFeatures(json__3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__3.addFeatures(features__3);
var lyr__3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__3, 
                style: style__3,
                popuplayertitle: 'Виды культур',
                interactive: true,
    title: 'Виды культур<br />\
    <img src="styles/legend/_3_0.png" /> озимая пшеница<br />\
    <img src="styles/legend/_3_1.png" /> яровой ячмень<br />\
    <img src="styles/legend/_3_2.png" /> сафлор<br />\
    <img src="styles/legend/_3_3.png" /> люцерна<br />\
    <img src="styles/legend/_3_4.png" /> пар<br />' });
var format__4 = new ol.format.GeoJSON();
var features__4 = format__4.readFeatures(json__4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__4.addFeatures(features__4);
var lyr__4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__4, 
                style: style__4,
                popuplayertitle: 'Граница района',
                interactive: true,
                title: '<img src="styles/legend/_4.png" /> Граница района'
            });
var format__5 = new ol.format.GeoJSON();
var features__5 = format__5.readFeatures(json__5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__5.addFeatures(features__5);
var lyr__5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__5, 
                style: style__5,
                popuplayertitle: 'Граница РК',
                interactive: true,
                title: '<img src="styles/legend/_5.png" /> Граница РК'
            });
var format__6 = new ol.format.GeoJSON();
var features__6 = format__6.readFeatures(json__6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__6.addFeatures(features__6);
var lyr__6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__6, 
                style: style__6,
                popuplayertitle: 'Границы с.о',
                interactive: true,
                title: '<img src="styles/legend/_6.png" /> Границы с.о'
            });

lyr_OSMStandard_0.setVisible(true);lyr__1.setVisible(true);lyr__2.setVisible(true);lyr__3.setVisible(true);lyr__4.setVisible(true);lyr__5.setVisible(true);lyr__6.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr__1,lyr__2,lyr__3,lyr__4,lyr__5,lyr__6];
lyr__1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'name': 'name', });
lyr__2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'id': 'id', 'name': 'name', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr__3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'Кадас': 'Кадас', 'Када_1': 'Када_1', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'crop_type': 'crop_type', 'adm_center': 'adm_center', 'district': 'district', 'ndvi_24_03': 'ndvi_24_03', 'ndvi3103': 'ndvi3103', 'ndvi1304': 'ndvi1304', 'ndvi1504': 'ndvi1504', 'ndvi2804': 'ndvi2804', 'ndvi2503': 'ndvi2503', 'ndvi13042': 'ndvi13042', 'ndvi1305': 'ndvi1305', 'ndvi1206': 'ndvi1206', 'ndvi25042_': 'ndvi25042_', 'ga': 'ga', 'Виды культ': 'Виды культ', 'Район': 'Район', 'сельхоз ок': 'сельхоз ок', });
lyr__4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'LEFT_FID': 'LEFT_FID', 'RIGHT_FID': 'RIGHT_FID', 'Shape_Leng': 'Shape_Leng', });
lyr__5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'LEFT_FID': 'LEFT_FID', 'RIGHT_FID': 'RIGHT_FID', 'Shape_Leng': 'Shape_Leng', });
lyr__6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'LEFT_FID': 'LEFT_FID', 'RIGHT_FID': 'RIGHT_FID', 'Shape_Leng': 'Shape_Leng', });
lyr__1.set('fieldImages', {'OBJECTID': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'name': 'TextEdit', });
lyr__2.set('fieldImages', {'OBJECTID': 'TextEdit', 'id': 'TextEdit', 'name': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr__3.set('fieldImages', {'OBJECTID': 'TextEdit', 'Id': 'TextEdit', 'Кадас': 'TextEdit', 'Када_1': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'crop_type': 'TextEdit', 'adm_center': 'TextEdit', 'district': 'TextEdit', 'ndvi_24_03': 'TextEdit', 'ndvi3103': 'TextEdit', 'ndvi1304': 'TextEdit', 'ndvi1504': 'TextEdit', 'ndvi2804': 'TextEdit', 'ndvi2503': 'TextEdit', 'ndvi13042': 'TextEdit', 'ndvi1305': 'TextEdit', 'ndvi1206': 'TextEdit', 'ndvi25042_': 'TextEdit', 'ga': 'TextEdit', 'Виды культ': '', 'Район': '', 'сельхоз ок': '', });
lyr__4.set('fieldImages', {'OBJECTID': 'TextEdit', 'LEFT_FID': 'TextEdit', 'RIGHT_FID': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr__5.set('fieldImages', {'OBJECTID': 'TextEdit', 'LEFT_FID': 'TextEdit', 'RIGHT_FID': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr__6.set('fieldImages', {'OBJECTID': 'TextEdit', 'LEFT_FID': 'TextEdit', 'RIGHT_FID': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr__1.set('fieldLabels', {'OBJECTID': 'hidden field', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'name': 'header label - visible with data', });
lyr__2.set('fieldLabels', {'OBJECTID': 'hidden field', 'id': 'hidden field', 'name': 'header label - visible with data', 'Shape_Leng': 'hidden field', 'Shape_Area': 'hidden field', });
lyr__3.set('fieldLabels', {'OBJECTID': 'hidden field', 'Id': 'hidden field', 'Кадас': 'header label - visible with data', 'Када_1': 'inline label - visible with data', 'Shape_Leng': 'hidden field', 'Shape_Area': 'hidden field', 'crop_type': 'hidden field', 'adm_center': 'hidden field', 'district': 'hidden field', 'ndvi_24_03': 'hidden field', 'ndvi3103': 'hidden field', 'ndvi1304': 'hidden field', 'ndvi1504': 'hidden field', 'ndvi2804': 'hidden field', 'ndvi2503': 'hidden field', 'ndvi13042': 'hidden field', 'ndvi1305': 'hidden field', 'ndvi1206': 'hidden field', 'ndvi25042_': 'hidden field', 'ga': 'hidden field', 'Виды культ': 'inline label - visible with data', 'Район': 'inline label - visible with data', 'сельхоз ок': 'inline label - visible with data', });
lyr__4.set('fieldLabels', {'OBJECTID': 'hidden field', 'LEFT_FID': 'hidden field', 'RIGHT_FID': 'hidden field', 'Shape_Leng': 'hidden field', });
lyr__5.set('fieldLabels', {'OBJECTID': 'hidden field', 'LEFT_FID': 'hidden field', 'RIGHT_FID': 'hidden field', 'Shape_Leng': 'hidden field', });
lyr__6.set('fieldLabels', {'OBJECTID': 'hidden field', 'LEFT_FID': 'hidden field', 'RIGHT_FID': 'hidden field', 'Shape_Leng': 'hidden field', });
lyr__6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});