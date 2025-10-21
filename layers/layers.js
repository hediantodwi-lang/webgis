var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_OSMStandard_1 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_IP590VOLCANICDISASTERRISKREDUCTIONBLITAR_2 = new ol.format.GeoJSON();
var features_IP590VOLCANICDISASTERRISKREDUCTIONBLITAR_2 = format_IP590VOLCANICDISASTERRISKREDUCTIONBLITAR_2.readFeatures(json_IP590VOLCANICDISASTERRISKREDUCTIONBLITAR_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IP590VOLCANICDISASTERRISKREDUCTIONBLITAR_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IP590VOLCANICDISASTERRISKREDUCTIONBLITAR_2.addFeatures(features_IP590VOLCANICDISASTERRISKREDUCTIONBLITAR_2);
var lyr_IP590VOLCANICDISASTERRISKREDUCTIONBLITAR_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IP590VOLCANICDISASTERRISKREDUCTIONBLITAR_2, 
                style: style_IP590VOLCANICDISASTERRISKREDUCTIONBLITAR_2,
                popuplayertitle: 'IP 590 VOLCANIC DISASTER RISK REDUCTION BLITAR',
                interactive: true,
                title: '<img src="styles/legend/IP590VOLCANICDISASTERRISKREDUCTIONBLITAR_2.png" /> IP 590 VOLCANIC DISASTER RISK REDUCTION BLITAR'
            });
var format_IP590VOLCANICDISASTERRISKREDUCTIONKEDIRI_3 = new ol.format.GeoJSON();
var features_IP590VOLCANICDISASTERRISKREDUCTIONKEDIRI_3 = format_IP590VOLCANICDISASTERRISKREDUCTIONKEDIRI_3.readFeatures(json_IP590VOLCANICDISASTERRISKREDUCTIONKEDIRI_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IP590VOLCANICDISASTERRISKREDUCTIONKEDIRI_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IP590VOLCANICDISASTERRISKREDUCTIONKEDIRI_3.addFeatures(features_IP590VOLCANICDISASTERRISKREDUCTIONKEDIRI_3);
var lyr_IP590VOLCANICDISASTERRISKREDUCTIONKEDIRI_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IP590VOLCANICDISASTERRISKREDUCTIONKEDIRI_3, 
                style: style_IP590VOLCANICDISASTERRISKREDUCTIONKEDIRI_3,
                popuplayertitle: 'IP 590 VOLCANIC DISASTER RISK REDUCTION KEDIRI',
                interactive: true,
                title: '<img src="styles/legend/IP590VOLCANICDISASTERRISKREDUCTIONKEDIRI_3.png" /> IP 590 VOLCANIC DISASTER RISK REDUCTION KEDIRI'
            });
var format_IP590VOLCANICDISASTERRISKREDUCTIONLUMAJANG_4 = new ol.format.GeoJSON();
var features_IP590VOLCANICDISASTERRISKREDUCTIONLUMAJANG_4 = format_IP590VOLCANICDISASTERRISKREDUCTIONLUMAJANG_4.readFeatures(json_IP590VOLCANICDISASTERRISKREDUCTIONLUMAJANG_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IP590VOLCANICDISASTERRISKREDUCTIONLUMAJANG_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IP590VOLCANICDISASTERRISKREDUCTIONLUMAJANG_4.addFeatures(features_IP590VOLCANICDISASTERRISKREDUCTIONLUMAJANG_4);
var lyr_IP590VOLCANICDISASTERRISKREDUCTIONLUMAJANG_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IP590VOLCANICDISASTERRISKREDUCTIONLUMAJANG_4, 
                style: style_IP590VOLCANICDISASTERRISKREDUCTIONLUMAJANG_4,
                popuplayertitle: 'IP 590 VOLCANIC DISASTER RISK REDUCTION LUMAJANG',
                interactive: true,
                title: '<img src="styles/legend/IP590VOLCANICDISASTERRISKREDUCTIONLUMAJANG_4.png" /> IP 590 VOLCANIC DISASTER RISK REDUCTION LUMAJANG'
            });
var format_IP590VOLCANICDISASTERRISKREDUCTIONMALANG_5 = new ol.format.GeoJSON();
var features_IP590VOLCANICDISASTERRISKREDUCTIONMALANG_5 = format_IP590VOLCANICDISASTERRISKREDUCTIONMALANG_5.readFeatures(json_IP590VOLCANICDISASTERRISKREDUCTIONMALANG_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IP590VOLCANICDISASTERRISKREDUCTIONMALANG_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IP590VOLCANICDISASTERRISKREDUCTIONMALANG_5.addFeatures(features_IP590VOLCANICDISASTERRISKREDUCTIONMALANG_5);
var lyr_IP590VOLCANICDISASTERRISKREDUCTIONMALANG_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IP590VOLCANICDISASTERRISKREDUCTIONMALANG_5, 
                style: style_IP590VOLCANICDISASTERRISKREDUCTIONMALANG_5,
                popuplayertitle: 'IP 590 VOLCANIC DISASTER RISK REDUCTION MALANG',
                interactive: true,
                title: '<img src="styles/legend/IP590VOLCANICDISASTERRISKREDUCTIONMALANG_5.png" /> IP 590 VOLCANIC DISASTER RISK REDUCTION MALANG'
            });
var format_IP590VOLCANICDISASTERRISKREDUCTIONKARANGASEM_6 = new ol.format.GeoJSON();
var features_IP590VOLCANICDISASTERRISKREDUCTIONKARANGASEM_6 = format_IP590VOLCANICDISASTERRISKREDUCTIONKARANGASEM_6.readFeatures(json_IP590VOLCANICDISASTERRISKREDUCTIONKARANGASEM_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IP590VOLCANICDISASTERRISKREDUCTIONKARANGASEM_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IP590VOLCANICDISASTERRISKREDUCTIONKARANGASEM_6.addFeatures(features_IP590VOLCANICDISASTERRISKREDUCTIONKARANGASEM_6);
var lyr_IP590VOLCANICDISASTERRISKREDUCTIONKARANGASEM_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IP590VOLCANICDISASTERRISKREDUCTIONKARANGASEM_6, 
                style: style_IP590VOLCANICDISASTERRISKREDUCTIONKARANGASEM_6,
                popuplayertitle: 'IP 590 VOLCANIC DISASTER RISK REDUCTION KARANGASEM',
                interactive: true,
                title: '<img src="styles/legend/IP590VOLCANICDISASTERRISKREDUCTIONKARANGASEM_6.png" /> IP 590 VOLCANIC DISASTER RISK REDUCTION KARANGASEM'
            });
var format_IP582UFCSIPHASEIIKOTABIMA_7 = new ol.format.GeoJSON();
var features_IP582UFCSIPHASEIIKOTABIMA_7 = format_IP582UFCSIPHASEIIKOTABIMA_7.readFeatures(json_IP582UFCSIPHASEIIKOTABIMA_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IP582UFCSIPHASEIIKOTABIMA_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IP582UFCSIPHASEIIKOTABIMA_7.addFeatures(features_IP582UFCSIPHASEIIKOTABIMA_7);
var lyr_IP582UFCSIPHASEIIKOTABIMA_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IP582UFCSIPHASEIIKOTABIMA_7, 
                style: style_IP582UFCSIPHASEIIKOTABIMA_7,
                popuplayertitle: 'IP 582 UFCSI PHASE II KOTA BIMA',
                interactive: true,
                title: '<img src="styles/legend/IP582UFCSIPHASEIIKOTABIMA_7.png" /> IP 582 UFCSI PHASE II KOTA BIMA'
            });
var format_IP582UFCSIPHASEIIKOTAJAMBI_8 = new ol.format.GeoJSON();
var features_IP582UFCSIPHASEIIKOTAJAMBI_8 = format_IP582UFCSIPHASEIIKOTAJAMBI_8.readFeatures(json_IP582UFCSIPHASEIIKOTAJAMBI_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IP582UFCSIPHASEIIKOTAJAMBI_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IP582UFCSIPHASEIIKOTAJAMBI_8.addFeatures(features_IP582UFCSIPHASEIIKOTAJAMBI_8);
var lyr_IP582UFCSIPHASEIIKOTAJAMBI_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IP582UFCSIPHASEIIKOTAJAMBI_8, 
                style: style_IP582UFCSIPHASEIIKOTAJAMBI_8,
                popuplayertitle: 'IP 582 UFCSI PHASE II KOTA JAMBI',
                interactive: true,
                title: '<img src="styles/legend/IP582UFCSIPHASEIIKOTAJAMBI_8.png" /> IP 582 UFCSI PHASE II KOTA JAMBI'
            });
var format_IP582UFCSIPHASEIIKOTAPADANG_9 = new ol.format.GeoJSON();
var features_IP582UFCSIPHASEIIKOTAPADANG_9 = format_IP582UFCSIPHASEIIKOTAPADANG_9.readFeatures(json_IP582UFCSIPHASEIIKOTAPADANG_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IP582UFCSIPHASEIIKOTAPADANG_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IP582UFCSIPHASEIIKOTAPADANG_9.addFeatures(features_IP582UFCSIPHASEIIKOTAPADANG_9);
var lyr_IP582UFCSIPHASEIIKOTAPADANG_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IP582UFCSIPHASEIIKOTAPADANG_9, 
                style: style_IP582UFCSIPHASEIIKOTAPADANG_9,
                popuplayertitle: 'IP 582 UFCSI PHASE II KOTA PADANG',
                interactive: true,
                title: '<img src="styles/legend/IP582UFCSIPHASEIIKOTAPADANG_9.png" /> IP 582 UFCSI PHASE II KOTA PADANG'
            });
var format_IP582UFCSIPHASEIIKOTAPEKANBARU_10 = new ol.format.GeoJSON();
var features_IP582UFCSIPHASEIIKOTAPEKANBARU_10 = format_IP582UFCSIPHASEIIKOTAPEKANBARU_10.readFeatures(json_IP582UFCSIPHASEIIKOTAPEKANBARU_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IP582UFCSIPHASEIIKOTAPEKANBARU_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IP582UFCSIPHASEIIKOTAPEKANBARU_10.addFeatures(features_IP582UFCSIPHASEIIKOTAPEKANBARU_10);
var lyr_IP582UFCSIPHASEIIKOTAPEKANBARU_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IP582UFCSIPHASEIIKOTAPEKANBARU_10, 
                style: style_IP582UFCSIPHASEIIKOTAPEKANBARU_10,
                popuplayertitle: 'IP 582 UFCSI PHASE II KOTA PEKANBARU',
                interactive: true,
                title: '<img src="styles/legend/IP582UFCSIPHASEIIKOTAPEKANBARU_10.png" /> IP 582 UFCSI PHASE II KOTA PEKANBARU'
            });
var format_IP580IRSL_11 = new ol.format.GeoJSON();
var features_IP580IRSL_11 = format_IP580IRSL_11.readFeatures(json_IP580IRSL_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IP580IRSL_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IP580IRSL_11.addFeatures(features_IP580IRSL_11);
var lyr_IP580IRSL_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IP580IRSL_11, 
                style: style_IP580IRSL_11,
                popuplayertitle: 'IP 580 IRSL',
                interactive: true,
                title: '<img src="styles/legend/IP580IRSL_11.png" /> IP 580 IRSL'
            });
var format_IP575BBCPPHASEIIBADUNG_12 = new ol.format.GeoJSON();
var features_IP575BBCPPHASEIIBADUNG_12 = format_IP575BBCPPHASEIIBADUNG_12.readFeatures(json_IP575BBCPPHASEIIBADUNG_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IP575BBCPPHASEIIBADUNG_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IP575BBCPPHASEIIBADUNG_12.addFeatures(features_IP575BBCPPHASEIIBADUNG_12);
var lyr_IP575BBCPPHASEIIBADUNG_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IP575BBCPPHASEIIBADUNG_12, 
                style: style_IP575BBCPPHASEIIBADUNG_12,
                popuplayertitle: 'IP 575 BBCP PHASE II BADUNG',
                interactive: true,
                title: '<img src="styles/legend/IP575BBCPPHASEIIBADUNG_12.png" /> IP 575 BBCP PHASE II BADUNG'
            });
var format_IP575BBCPPHASEIIKARANGASEM_13 = new ol.format.GeoJSON();
var features_IP575BBCPPHASEIIKARANGASEM_13 = format_IP575BBCPPHASEIIKARANGASEM_13.readFeatures(json_IP575BBCPPHASEIIKARANGASEM_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IP575BBCPPHASEIIKARANGASEM_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IP575BBCPPHASEIIKARANGASEM_13.addFeatures(features_IP575BBCPPHASEIIKARANGASEM_13);
var lyr_IP575BBCPPHASEIIKARANGASEM_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IP575BBCPPHASEIIKARANGASEM_13, 
                style: style_IP575BBCPPHASEIIKARANGASEM_13,
                popuplayertitle: 'IP 575 BBCP PHASE II KARANGASEM',
                interactive: true,
                title: '<img src="styles/legend/IP575BBCPPHASEIIKARANGASEM_13.png" /> IP 575 BBCP PHASE II KARANGASEM'
            });
var format_IP574KIPIIIOKUT_14 = new ol.format.GeoJSON();
var features_IP574KIPIIIOKUT_14 = format_IP574KIPIIIOKUT_14.readFeatures(json_IP574KIPIIIOKUT_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IP574KIPIIIOKUT_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IP574KIPIIIOKUT_14.addFeatures(features_IP574KIPIIIOKUT_14);
var lyr_IP574KIPIIIOKUT_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IP574KIPIIIOKUT_14, 
                style: style_IP574KIPIIIOKUT_14,
                popuplayertitle: 'IP 574 KIP III OKUT',
                interactive: true,
                title: '<img src="styles/legend/IP574KIPIIIOKUT_14.png" /> IP 574 KIP III OKUT'
            });
var format_IP574KIPIIIOKI_15 = new ol.format.GeoJSON();
var features_IP574KIPIIIOKI_15 = format_IP574KIPIIIOKI_15.readFeatures(json_IP574KIPIIIOKI_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IP574KIPIIIOKI_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IP574KIPIIIOKI_15.addFeatures(features_IP574KIPIIIOKI_15);
var lyr_IP574KIPIIIOKI_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IP574KIPIIIOKI_15, 
                style: style_IP574KIPIIIOKI_15,
                popuplayertitle: 'IP 574 KIP III OKI',
                interactive: true,
                title: '<img src="styles/legend/IP574KIPIIIOKI_15.png" /> IP 574 KIP III OKI'
            });
var format_IP573RentangIrrigationModernizationProjectMajalengka_16 = new ol.format.GeoJSON();
var features_IP573RentangIrrigationModernizationProjectMajalengka_16 = format_IP573RentangIrrigationModernizationProjectMajalengka_16.readFeatures(json_IP573RentangIrrigationModernizationProjectMajalengka_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IP573RentangIrrigationModernizationProjectMajalengka_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IP573RentangIrrigationModernizationProjectMajalengka_16.addFeatures(features_IP573RentangIrrigationModernizationProjectMajalengka_16);
var lyr_IP573RentangIrrigationModernizationProjectMajalengka_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IP573RentangIrrigationModernizationProjectMajalengka_16, 
                style: style_IP573RentangIrrigationModernizationProjectMajalengka_16,
                popuplayertitle: 'IP 573 Rentang Irrigation Modernization Project Majalengka',
                interactive: true,
                title: '<img src="styles/legend/IP573RentangIrrigationModernizationProjectMajalengka_16.png" /> IP 573 Rentang Irrigation Modernization Project Majalengka'
            });
var format_IP573RentangIrrigationModernizationProjectCirebon_17 = new ol.format.GeoJSON();
var features_IP573RentangIrrigationModernizationProjectCirebon_17 = format_IP573RentangIrrigationModernizationProjectCirebon_17.readFeatures(json_IP573RentangIrrigationModernizationProjectCirebon_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IP573RentangIrrigationModernizationProjectCirebon_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IP573RentangIrrigationModernizationProjectCirebon_17.addFeatures(features_IP573RentangIrrigationModernizationProjectCirebon_17);
var lyr_IP573RentangIrrigationModernizationProjectCirebon_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IP573RentangIrrigationModernizationProjectCirebon_17, 
                style: style_IP573RentangIrrigationModernizationProjectCirebon_17,
                popuplayertitle: 'IP 573 Rentang Irrigation Modernization Project Cirebon',
                interactive: true,
                title: '<img src="styles/legend/IP573RentangIrrigationModernizationProjectCirebon_17.png" /> IP 573 Rentang Irrigation Modernization Project Cirebon'
            });
var format_IP573RentangIrrigationModernizationProjectKotaCirebon_18 = new ol.format.GeoJSON();
var features_IP573RentangIrrigationModernizationProjectKotaCirebon_18 = format_IP573RentangIrrigationModernizationProjectKotaCirebon_18.readFeatures(json_IP573RentangIrrigationModernizationProjectKotaCirebon_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IP573RentangIrrigationModernizationProjectKotaCirebon_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IP573RentangIrrigationModernizationProjectKotaCirebon_18.addFeatures(features_IP573RentangIrrigationModernizationProjectKotaCirebon_18);
var lyr_IP573RentangIrrigationModernizationProjectKotaCirebon_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IP573RentangIrrigationModernizationProjectKotaCirebon_18, 
                style: style_IP573RentangIrrigationModernizationProjectKotaCirebon_18,
                popuplayertitle: 'IP 573 Rentang Irrigation Modernization Project  Kota Cirebon',
                interactive: true,
                title: '<img src="styles/legend/IP573RentangIrrigationModernizationProjectKotaCirebon_18.png" /> IP 573 Rentang Irrigation Modernization Project  Kota Cirebon'
            });
var format_IP573RentangIrrigationModernizationProjectIndramayu_19 = new ol.format.GeoJSON();
var features_IP573RentangIrrigationModernizationProjectIndramayu_19 = format_IP573RentangIrrigationModernizationProjectIndramayu_19.readFeatures(json_IP573RentangIrrigationModernizationProjectIndramayu_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IP573RentangIrrigationModernizationProjectIndramayu_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IP573RentangIrrigationModernizationProjectIndramayu_19.addFeatures(features_IP573RentangIrrigationModernizationProjectIndramayu_19);
var lyr_IP573RentangIrrigationModernizationProjectIndramayu_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IP573RentangIrrigationModernizationProjectIndramayu_19, 
                style: style_IP573RentangIrrigationModernizationProjectIndramayu_19,
                popuplayertitle: 'IP 573 Rentang Irrigation Modernization Project Indramayu',
                interactive: true,
                title: '<img src="styles/legend/IP573RentangIrrigationModernizationProjectIndramayu_19.png" /> IP 573 Rentang Irrigation Modernization Project Indramayu'
            });
var format_IP567CountermeasureforSedimentinWonogiri_20 = new ol.format.GeoJSON();
var features_IP567CountermeasureforSedimentinWonogiri_20 = format_IP567CountermeasureforSedimentinWonogiri_20.readFeatures(json_IP567CountermeasureforSedimentinWonogiri_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IP567CountermeasureforSedimentinWonogiri_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IP567CountermeasureforSedimentinWonogiri_20.addFeatures(features_IP567CountermeasureforSedimentinWonogiri_20);
var lyr_IP567CountermeasureforSedimentinWonogiri_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IP567CountermeasureforSedimentinWonogiri_20, 
                style: style_IP567CountermeasureforSedimentinWonogiri_20,
                popuplayertitle: 'IP 567 Countermeasure for Sediment in Wonogiri ',
                interactive: true,
                title: '<img src="styles/legend/IP567CountermeasureforSedimentinWonogiri_20.png" /> IP 567 Countermeasure for Sediment in Wonogiri '
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_OSMStandard_1.setVisible(true);lyr_IP590VOLCANICDISASTERRISKREDUCTIONBLITAR_2.setVisible(true);lyr_IP590VOLCANICDISASTERRISKREDUCTIONKEDIRI_3.setVisible(true);lyr_IP590VOLCANICDISASTERRISKREDUCTIONLUMAJANG_4.setVisible(true);lyr_IP590VOLCANICDISASTERRISKREDUCTIONMALANG_5.setVisible(true);lyr_IP590VOLCANICDISASTERRISKREDUCTIONKARANGASEM_6.setVisible(true);lyr_IP582UFCSIPHASEIIKOTABIMA_7.setVisible(true);lyr_IP582UFCSIPHASEIIKOTAJAMBI_8.setVisible(true);lyr_IP582UFCSIPHASEIIKOTAPADANG_9.setVisible(true);lyr_IP582UFCSIPHASEIIKOTAPEKANBARU_10.setVisible(true);lyr_IP580IRSL_11.setVisible(true);lyr_IP575BBCPPHASEIIBADUNG_12.setVisible(true);lyr_IP575BBCPPHASEIIKARANGASEM_13.setVisible(true);lyr_IP574KIPIIIOKUT_14.setVisible(true);lyr_IP574KIPIIIOKI_15.setVisible(true);lyr_IP573RentangIrrigationModernizationProjectMajalengka_16.setVisible(true);lyr_IP573RentangIrrigationModernizationProjectCirebon_17.setVisible(true);lyr_IP573RentangIrrigationModernizationProjectKotaCirebon_18.setVisible(true);lyr_IP573RentangIrrigationModernizationProjectIndramayu_19.setVisible(true);lyr_IP567CountermeasureforSedimentinWonogiri_20.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_OSMStandard_1,lyr_IP590VOLCANICDISASTERRISKREDUCTIONBLITAR_2,lyr_IP590VOLCANICDISASTERRISKREDUCTIONKEDIRI_3,lyr_IP590VOLCANICDISASTERRISKREDUCTIONLUMAJANG_4,lyr_IP590VOLCANICDISASTERRISKREDUCTIONMALANG_5,lyr_IP590VOLCANICDISASTERRISKREDUCTIONKARANGASEM_6,lyr_IP582UFCSIPHASEIIKOTABIMA_7,lyr_IP582UFCSIPHASEIIKOTAJAMBI_8,lyr_IP582UFCSIPHASEIIKOTAPADANG_9,lyr_IP582UFCSIPHASEIIKOTAPEKANBARU_10,lyr_IP580IRSL_11,lyr_IP575BBCPPHASEIIBADUNG_12,lyr_IP575BBCPPHASEIIKARANGASEM_13,lyr_IP574KIPIIIOKUT_14,lyr_IP574KIPIIIOKI_15,lyr_IP573RentangIrrigationModernizationProjectMajalengka_16,lyr_IP573RentangIrrigationModernizationProjectCirebon_17,lyr_IP573RentangIrrigationModernizationProjectKotaCirebon_18,lyr_IP573RentangIrrigationModernizationProjectIndramayu_19,lyr_IP567CountermeasureforSedimentinWonogiri_20];
lyr_IP590VOLCANICDISASTERRISKREDUCTIONBLITAR_2.set('fieldAliases', {'WILAYAH': 'WILAYAH', 'LUASWH': 'LUASWH', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'Kegiatan': 'Kegiatan', 'KEUANGAN': 'KEUANGAN', 'FISIK': 'FISIK', });
lyr_IP590VOLCANICDISASTERRISKREDUCTIONKEDIRI_3.set('fieldAliases', {'WILAYAH': 'WILAYAH', 'LUASWH': 'LUASWH', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'Kegiatan': 'Kegiatan', 'KEUANGAN': 'KEUANGAN', 'FISIK': 'FISIK', });
lyr_IP590VOLCANICDISASTERRISKREDUCTIONLUMAJANG_4.set('fieldAliases', {'WILAYAH': 'WILAYAH', 'LUASWH': 'LUASWH', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'Kegiatan': 'Kegiatan', 'KEUANGAN': 'KEUANGAN', 'FISIK': 'FISIK', });
lyr_IP590VOLCANICDISASTERRISKREDUCTIONMALANG_5.set('fieldAliases', {'WILAYAH': 'WILAYAH', 'LUASWH': 'LUASWH', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'SISA': 'SISA', 'PROGRES': 'PROGRES', 'Kegiatan': 'Kegiatan', 'KETERANGAN': 'KETERANGAN', 'PERSENTASE': 'PERSENTASE', 'KEUANGAN': 'KEUANGAN', 'FISIK': 'FISIK', });
lyr_IP590VOLCANICDISASTERRISKREDUCTIONKARANGASEM_6.set('fieldAliases', {'WILAYAH': 'WILAYAH', 'LUASWH': 'LUASWH', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'PROGRES': 'PROGRES', 'SISA': 'SISA', 'Kegiatan': 'Kegiatan', 'KEUANGAN': 'KEUANGAN', 'FISIK': 'FISIK', });
lyr_IP582UFCSIPHASEIIKOTABIMA_7.set('fieldAliases', {'WILAYAH': 'WILAYAH', 'LUASWH': 'LUASWH', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'Kegiatan': 'Kegiatan', 'PROGRES': 'PROGRES', 'SISA': 'SISA', 'KETERANGAN': 'KETERANGAN', 'PERSENTASE': 'PERSENTASE', 'FISIK': 'FISIK', 'KEUANGAN': 'KEUANGAN', });
lyr_IP582UFCSIPHASEIIKOTAJAMBI_8.set('fieldAliases', {'WILAYAH': 'WILAYAH', 'LUASWH': 'LUASWH', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'Kegiatan': 'Kegiatan', 'KEUANGAN': 'KEUANGAN', 'FISIK': 'FISIK', });
lyr_IP582UFCSIPHASEIIKOTAPADANG_9.set('fieldAliases', {'WILAYAH': 'WILAYAH', 'LUASWH': 'LUASWH', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'PROGRES': 'PROGRES', 'SISA': 'SISA', 'Kegiatan': 'Kegiatan', 'KETERANGAN': 'KETERANGAN', 'PERSENTASE': 'PERSENTASE', 'KEUANGAN': 'KEUANGAN', 'FISIK': 'FISIK', });
lyr_IP582UFCSIPHASEIIKOTAPEKANBARU_10.set('fieldAliases', {'WILAYAH': 'WILAYAH', 'LUASWH': 'LUASWH', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'Kegiatan': 'Kegiatan', 'KEUANGAN': 'KEUANGAN', 'FISIK': 'FISIK', });
lyr_IP580IRSL_11.set('fieldAliases', {'WILAYAH': 'WILAYAH', 'LUASWH': 'LUASWH', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'PROGRES': 'PROGRES', 'SISA': 'SISA', 'Kegiatan': 'Kegiatan', 'KETERANGAN': 'KETERANGAN', 'PERSENTASE': 'PERSENTASE', 'KEUANGAN': 'KEUANGAN', 'FISIK': 'FISIK', });
lyr_IP575BBCPPHASEIIBADUNG_12.set('fieldAliases', {'WILAYAH': 'WILAYAH', 'LUASWH': 'LUASWH', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'PROGRES': 'PROGRES', 'SISA': 'SISA', 'Kegiatan': 'Kegiatan', 'KETERANGAN': 'KETERANGAN', 'PERSENTASE': 'PERSENTASE', 'KEUANGAN': 'KEUANGAN', 'FISIK': 'FISIK', });
lyr_IP575BBCPPHASEIIKARANGASEM_13.set('fieldAliases', {'WILAYAH': 'WILAYAH', 'LUASWH': 'LUASWH', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'PROGRES': 'PROGRES', 'SISA': 'SISA', 'Kegiatan': 'Kegiatan', 'KEUANGAN': 'KEUANGAN', 'FISIK': 'FISIK', });
lyr_IP574KIPIIIOKUT_14.set('fieldAliases', {'WILAYAH': 'WILAYAH', 'LUASWH': 'LUASWH', 'Kegiatan': 'Kegiatan', 'KEUANGAN': 'KEUANGAN', 'FISIK': 'FISIK', });
lyr_IP574KIPIIIOKI_15.set('fieldAliases', {'WILAYAH': 'WILAYAH', 'LUASWH': 'LUASWH', 'KEUANGAN': 'KEUANGAN', 'KEGIATAN': 'KEGIATAN', 'FISIK': 'FISIK', 'PROGRES': 'PROGRES', 'SISA': 'SISA', });
lyr_IP573RentangIrrigationModernizationProjectMajalengka_16.set('fieldAliases', {'WILAYAH': 'WILAYAH', 'LUASWH': 'LUASWH', 'Kegiatab': 'Kegiatab', 'KEUANGAN': 'KEUANGAN', 'FISIK': 'FISIK', });
lyr_IP573RentangIrrigationModernizationProjectCirebon_17.set('fieldAliases', {'WILAYAH': 'WILAYAH', 'LUASWH': 'LUASWH', 'Kegiatan': 'Kegiatan', 'KEUANGAN': 'KEUANGAN', 'FISIK': 'FISIK', });
lyr_IP573RentangIrrigationModernizationProjectKotaCirebon_18.set('fieldAliases', {'WILAYAH': 'WILAYAH', 'LUASWH': 'LUASWH', 'Kegiatan': 'Kegiatan', 'KEUANGAN': 'KEUANGAN', 'FISIK': 'FISIK', });
lyr_IP573RentangIrrigationModernizationProjectIndramayu_19.set('fieldAliases', {'WILAYAH': 'WILAYAH', 'LUASWH': 'LUASWH', 'KEUANGAN': 'KEUANGAN', 'Kegiatan': 'Kegiatan', 'FISIK': 'FISIK', 'PROGRES': 'PROGRES', 'SISA': 'SISA', });
lyr_IP567CountermeasureforSedimentinWonogiri_20.set('fieldAliases', {'WILAYAH': 'WILAYAH', 'LUASWH': 'LUASWH', 'KEUANGAN': 'KEUANGAN', 'KEGIATAN': 'KEGIATAN', 'FISIK': 'FISIK', 'PROGRES': 'PROGRES', 'SISA': 'SISA', });
lyr_IP590VOLCANICDISASTERRISKREDUCTIONBLITAR_2.set('fieldImages', {'WILAYAH': 'TextEdit', 'LUASWH': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Kegiatan': '', 'KEUANGAN': '', 'FISIK': '', });
lyr_IP590VOLCANICDISASTERRISKREDUCTIONKEDIRI_3.set('fieldImages', {'WILAYAH': 'TextEdit', 'LUASWH': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Kegiatan': '', 'KEUANGAN': '', 'FISIK': '', });
lyr_IP590VOLCANICDISASTERRISKREDUCTIONLUMAJANG_4.set('fieldImages', {'WILAYAH': 'TextEdit', 'LUASWH': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Kegiatan': '', 'KEUANGAN': '', 'FISIK': '', });
lyr_IP590VOLCANICDISASTERRISKREDUCTIONMALANG_5.set('fieldImages', {'WILAYAH': 'TextEdit', 'LUASWH': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'SISA': 'TextEdit', 'PROGRES': 'TextEdit', 'Kegiatan': '', 'KETERANGAN': '', 'PERSENTASE': '', 'KEUANGAN': '', 'FISIK': '', });
lyr_IP590VOLCANICDISASTERRISKREDUCTIONKARANGASEM_6.set('fieldImages', {'WILAYAH': 'TextEdit', 'LUASWH': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'PROGRES': 'TextEdit', 'SISA': 'TextEdit', 'Kegiatan': '', 'KEUANGAN': '', 'FISIK': '', });
lyr_IP582UFCSIPHASEIIKOTABIMA_7.set('fieldImages', {'WILAYAH': 'TextEdit', 'LUASWH': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Kegiatan': '', 'PROGRES': '', 'SISA': '', 'KETERANGAN': '', 'PERSENTASE': '', 'FISIK': '', 'KEUANGAN': '', });
lyr_IP582UFCSIPHASEIIKOTAJAMBI_8.set('fieldImages', {'WILAYAH': 'TextEdit', 'LUASWH': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Kegiatan': '', 'KEUANGAN': '', 'FISIK': '', });
lyr_IP582UFCSIPHASEIIKOTAPADANG_9.set('fieldImages', {'WILAYAH': 'TextEdit', 'LUASWH': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'PROGRES': 'TextEdit', 'SISA': 'TextEdit', 'Kegiatan': '', 'KETERANGAN': '', 'PERSENTASE': '', 'KEUANGAN': '', 'FISIK': '', });
lyr_IP582UFCSIPHASEIIKOTAPEKANBARU_10.set('fieldImages', {'WILAYAH': 'TextEdit', 'LUASWH': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Kegiatan': '', 'KEUANGAN': '', 'FISIK': '', });
lyr_IP580IRSL_11.set('fieldImages', {'WILAYAH': 'TextEdit', 'LUASWH': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'PROGRES': 'TextEdit', 'SISA': 'TextEdit', 'Kegiatan': '', 'KETERANGAN': '', 'PERSENTASE': '', 'KEUANGAN': '', 'FISIK': '', });
lyr_IP575BBCPPHASEIIBADUNG_12.set('fieldImages', {'WILAYAH': 'TextEdit', 'LUASWH': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'PROGRES': 'TextEdit', 'SISA': 'TextEdit', 'Kegiatan': '', 'KETERANGAN': '', 'PERSENTASE': '', 'KEUANGAN': '', 'FISIK': '', });
lyr_IP575BBCPPHASEIIKARANGASEM_13.set('fieldImages', {'WILAYAH': 'TextEdit', 'LUASWH': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'PROGRES': 'TextEdit', 'SISA': 'TextEdit', 'Kegiatan': '', 'KEUANGAN': '', 'FISIK': '', });
lyr_IP574KIPIIIOKUT_14.set('fieldImages', {'WILAYAH': 'TextEdit', 'LUASWH': 'TextEdit', 'Kegiatan': '', 'KEUANGAN': '', 'FISIK': '', });
lyr_IP574KIPIIIOKI_15.set('fieldImages', {'WILAYAH': 'TextEdit', 'LUASWH': 'TextEdit', 'KEUANGAN': '', 'KEGIATAN': '', 'FISIK': '', 'PROGRES': '', 'SISA': '', });
lyr_IP573RentangIrrigationModernizationProjectMajalengka_16.set('fieldImages', {'WILAYAH': 'TextEdit', 'LUASWH': 'TextEdit', 'Kegiatab': 'TextEdit', 'KEUANGAN': 'TextEdit', 'FISIK': 'TextEdit', });
lyr_IP573RentangIrrigationModernizationProjectCirebon_17.set('fieldImages', {'WILAYAH': 'TextEdit', 'LUASWH': 'TextEdit', 'Kegiatan': '', 'KEUANGAN': '', 'FISIK': '', });
lyr_IP573RentangIrrigationModernizationProjectKotaCirebon_18.set('fieldImages', {'WILAYAH': 'TextEdit', 'LUASWH': 'TextEdit', 'Kegiatan': 'TextEdit', 'KEUANGAN': '', 'FISIK': '', });
lyr_IP573RentangIrrigationModernizationProjectIndramayu_19.set('fieldImages', {'WILAYAH': 'TextEdit', 'LUASWH': 'TextEdit', 'KEUANGAN': '', 'Kegiatan': '', 'FISIK': '', 'PROGRES': '', 'SISA': '', });
lyr_IP567CountermeasureforSedimentinWonogiri_20.set('fieldImages', {'WILAYAH': 'TextEdit', 'LUASWH': 'TextEdit', 'KEUANGAN': '', 'KEGIATAN': '', 'FISIK': '', 'PROGRES': '', 'SISA': '', });
lyr_IP590VOLCANICDISASTERRISKREDUCTIONBLITAR_2.set('fieldLabels', {'WILAYAH': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'Kegiatan': 'inline label - always visible', 'KEUANGAN': 'inline label - always visible', 'FISIK': 'inline label - always visible', });
lyr_IP590VOLCANICDISASTERRISKREDUCTIONKEDIRI_3.set('fieldLabels', {'WILAYAH': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'Kegiatan': 'inline label - always visible', 'KEUANGAN': 'inline label - always visible', 'FISIK': 'inline label - always visible', });
lyr_IP590VOLCANICDISASTERRISKREDUCTIONLUMAJANG_4.set('fieldLabels', {'WILAYAH': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'Kegiatan': 'inline label - always visible', 'KEUANGAN': 'inline label - always visible', 'FISIK': 'inline label - always visible', });
lyr_IP590VOLCANICDISASTERRISKREDUCTIONMALANG_5.set('fieldLabels', {'WILAYAH': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'SISA': 'hidden field', 'PROGRES': 'hidden field', 'Kegiatan': 'hidden field', 'KETERANGAN': 'hidden field', 'PERSENTASE': 'hidden field', 'KEUANGAN': 'inline label - always visible', 'FISIK': 'inline label - always visible', });
lyr_IP590VOLCANICDISASTERRISKREDUCTIONKARANGASEM_6.set('fieldLabels', {'WILAYAH': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'PROGRES': 'hidden field', 'SISA': 'hidden field', 'Kegiatan': 'inline label - always visible', 'KEUANGAN': 'inline label - always visible', 'FISIK': 'inline label - always visible', });
lyr_IP582UFCSIPHASEIIKOTABIMA_7.set('fieldLabels', {'WILAYAH': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'Kegiatan': 'inline label - always visible', 'PROGRES': 'hidden field', 'SISA': 'hidden field', 'KETERANGAN': 'hidden field', 'PERSENTASE': 'hidden field', 'FISIK': 'inline label - always visible', 'KEUANGAN': 'inline label - always visible', });
lyr_IP582UFCSIPHASEIIKOTAJAMBI_8.set('fieldLabels', {'WILAYAH': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'Kegiatan': 'inline label - always visible', 'KEUANGAN': 'inline label - always visible', 'FISIK': 'inline label - always visible', });
lyr_IP582UFCSIPHASEIIKOTAPADANG_9.set('fieldLabels', {'WILAYAH': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'PROGRES': 'hidden field', 'SISA': 'hidden field', 'Kegiatan': 'inline label - always visible', 'KETERANGAN': 'hidden field', 'PERSENTASE': 'hidden field', 'KEUANGAN': 'inline label - always visible', 'FISIK': 'inline label - always visible', });
lyr_IP582UFCSIPHASEIIKOTAPEKANBARU_10.set('fieldLabels', {'WILAYAH': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'Kegiatan': 'inline label - always visible', 'KEUANGAN': 'inline label - always visible', 'FISIK': 'inline label - always visible', });
lyr_IP580IRSL_11.set('fieldLabels', {'WILAYAH': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'PROGRES': 'hidden field', 'SISA': 'hidden field', 'Kegiatan': 'inline label - always visible', 'KETERANGAN': 'hidden field', 'PERSENTASE': 'inline label - always visible', 'KEUANGAN': 'inline label - always visible', 'FISIK': 'inline label - always visible', });
lyr_IP575BBCPPHASEIIBADUNG_12.set('fieldLabels', {'WILAYAH': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'PROGRES': 'hidden field', 'SISA': 'hidden field', 'Kegiatan': 'inline label - always visible', 'KETERANGAN': 'hidden field', 'PERSENTASE': 'hidden field', 'KEUANGAN': 'inline label - always visible', 'FISIK': 'inline label - always visible', });
lyr_IP575BBCPPHASEIIKARANGASEM_13.set('fieldLabels', {'WILAYAH': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'PROGRES': 'hidden field', 'SISA': 'hidden field', 'Kegiatan': 'inline label - always visible', 'KEUANGAN': 'inline label - always visible', 'FISIK': 'inline label - always visible', });
lyr_IP574KIPIIIOKUT_14.set('fieldLabels', {'WILAYAH': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'Kegiatan': 'inline label - always visible', 'KEUANGAN': 'inline label - always visible', 'FISIK': 'inline label - always visible', });
lyr_IP574KIPIIIOKI_15.set('fieldLabels', {'WILAYAH': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'KEUANGAN': 'inline label - always visible', 'KEGIATAN': 'inline label - always visible', 'FISIK': 'inline label - always visible', 'PROGRES': 'hidden field', 'SISA': 'hidden field', });
lyr_IP573RentangIrrigationModernizationProjectMajalengka_16.set('fieldLabels', {'WILAYAH': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'Kegiatab': 'inline label - always visible', 'KEUANGAN': 'inline label - always visible', 'FISIK': 'inline label - always visible', });
lyr_IP573RentangIrrigationModernizationProjectCirebon_17.set('fieldLabels', {'WILAYAH': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'Kegiatan': 'inline label - always visible', 'KEUANGAN': 'inline label - always visible', 'FISIK': 'inline label - always visible', });
lyr_IP573RentangIrrigationModernizationProjectKotaCirebon_18.set('fieldLabels', {'WILAYAH': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'Kegiatan': 'inline label - always visible', 'KEUANGAN': 'inline label - always visible', 'FISIK': 'inline label - always visible', });
lyr_IP573RentangIrrigationModernizationProjectIndramayu_19.set('fieldLabels', {'WILAYAH': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'KEUANGAN': 'inline label - always visible', 'Kegiatan': 'inline label - always visible', 'FISIK': 'inline label - always visible', 'PROGRES': 'hidden field', 'SISA': 'hidden field', });
lyr_IP567CountermeasureforSedimentinWonogiri_20.set('fieldLabels', {'WILAYAH': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'KEUANGAN': 'inline label - always visible', 'KEGIATAN': 'inline label - always visible', 'FISIK': 'inline label - always visible', 'PROGRES': 'hidden field', 'SISA': 'hidden field', });
lyr_IP567CountermeasureforSedimentinWonogiri_20.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});