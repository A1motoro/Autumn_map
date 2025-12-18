import { MapContainer, ZoomControl } from 'react-leaflet';
import { RoutingControl, PlantMarkers, InitialTileLayer } from './components/Map/MapContainer';
import MapControls from './components/Map/MapControls';
import PlantList from './components/Plants/PlantList';
import Header from './components/UI/Header';
import Sidebar from './components/UI/Sidebar';
import StatusBar from './components/UI/StatusBar';
import { MapProvider } from './contexts/MapContext';

function MapContent() {
  return (
    <>
      <InitialTileLayer />
      <PlantMarkers />
      <RoutingControl />
      <MapControls />
      <PlantList />
      <Header />
      <Sidebar />
      <StatusBar />
      <ZoomControl position="bottomright" />
    </>
  );
}

function App() {
  return (
    <MapProvider>
      <div className="h-screen w-screen overflow-hidden">
        <div className={`flex h-screen pt-[60px] box-border relative`}>
          <PlantList />
          <div className="flex-1 relative">
            <MapContainer
              center={[30.3081, 120.0827]}
              zoom={15}
              style={{ height: '100%', width: '100%' }}
              zoomControl={false}
              minZoom={10}
              maxZoom={18}
              scrollWheelZoom={true}
            >
              <MapContent />
            </MapContainer>
          </div>
        </div>
      </div>
    </MapProvider>
  );
}

export default App;
