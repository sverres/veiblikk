/**
 * Mapbox image tile layer with topo4 map tiles
 * 
 * https://github.com/sverres/veiblikk
 * 
 * sverre.stikbakke 27.11.2017
 */

map.on('load', () => {

  const minZoomThreshold = 15;

  map.addLayer({
    'id': 'topo',
    'type': 'raster',
    'minzoom': minZoomThreshold,
    'source': {
      'type': 'raster',
      'tiles': [
        'https://cache.kartverket.no/v1/service?'
        + 'Service=WMTS&'
        + 'Version=1.0.0&'
        + 'Request=GetTile&'
        + 'Format=image/png&'
        + 'Style=default&'
        + 'Layer=topo&'
        + 'TileMatrixSet=webmercator&'
        + 'TileMatrix={z}&'
        + 'TileCol={x}&'
        + 'TileRow={y}'
      ],
      'tileSize': 256
    },
    'paint': {}
  });
});
