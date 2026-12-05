var config = {
  accessToken: 'pk.eyJ1IjoidGhlYXdlbmciLCJhIjoiY211enRxdXg1MGE1ZzJ3cHJiY25jd3AzeSJ9.hu6_p9WGMdUXAuteHViv2w',

  style: 'mapbox://styles/mapbox/light-v11',
  transitionDuration: 2000,

  title: 'Seattle Traffic Collisions, 2025',
  subtitle: 'Where were collisions recorded, and how did their distribution vary across months and places?',
  byline: 'By Thea Weng · GEOG 458',

  collisions: './data/collisions_2025.geojson',
  streets: './data/seattle_streets.geojson',

  chapters: [
    {
      id: 'overview',
      label: 'Overview',
      title: '01. A Citywide Overview',
      alignment: 'left',

      description: 'This project explores the locations, severity, and monthly patterns of recorded traffic collisions in Seattle in 2025. The data comes from the Seattle Department of Transportation and contains 5,765 records. Of these, 5,635 have coordinates and can be mapped. The project aims to help Seattle residents and University of Washington students understand where collisions were recorded.',

      location: {
        center: [-122.335, 47.61],
        zoom: 10.3,
        pitch: 0,
        bearing: 0
      },

      mapAnimation: 'flyTo'
    },
    {
      id: 'months',
      label: 'Months',
      title: '02. Changes Across Months',
      alignment: 'left',

      description: 'In this dataset, March has the most collision records, with 545, while September has the fewest, with 403. The monthly chart and map allow readers to compare collision counts and locations across months. However, these differences alone cannot explain why the collisions occurred.',

      location: {
        center: [-122.335, 47.61],
        zoom: 10.3,
        pitch: 0,
        bearing: 0
      },

      mapAnimation: 'flyTo'
    },
    {
      id: 'downtown',
      label: 'Downtown',
      title: '03. A Closer Look at Downtown',
      alignment: 'left',

      description: 'Zooming in on downtown Seattle shows how collision locations relate to individual streets and intersections. This chapter examines where records cluster and how collisions of different severity levels are distributed. Clicking a collision point reveals its date, location, and severity.',

      location: {
        center: [-122.337, 47.608],
        zoom: 13.8,
        pitch: 0,
        bearing: 0
      },

      mapAnimation: 'flyTo'
    },
    {
      id: 'university',
      label: 'Comparison',
      title: '04. Comparison and Limitations',
      alignment: 'left',

      description: 'This chapter compares the University District with downtown at the same map scale to explore similarities and differences in collision distribution. Collision counts do not directly measure travel risk because this project does not account for traffic volume or the number of trips. In addition, 130 records lack coordinates and cannot be mapped. The map alone therefore cannot determine which area is the most dangerous.',

      location: {
        center: [-122.313, 47.661],
        zoom: 13.8,
        pitch: 0,
        bearing: 0
      },

      mapAnimation: 'flyTo'
    }
  ]
};