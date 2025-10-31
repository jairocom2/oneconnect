
import React, { useState, useEffect } from 'react';
import { Candidate, Job } from '../types';
import Loader from './Loader';

interface MapViewProps {
  items: (Candidate | Job)[];
  onMarkerClick: (item: Candidate | Job) => void;
  userMode: 'candidate' | 'company' | null;
}

const MAP_BOUNDS = {
  lat: { min: -23.75, max: -23.45 },
  lng: { min: -46.85, max: -46.35 },
};

const convertCoordsToPercent = (lat: number, lng: number) => {
  const y = 100 - ((lat - MAP_BOUNDS.lat.min) / (MAP_BOUNDS.lat.max - MAP_BOUNDS.lat.min) * 100);
  const x = (lng - MAP_BOUNDS.lng.min) / (MAP_BOUNDS.lng.max - MAP_BOUNDS.lng.min) * 100;
  return { top: `${y}%`, left: `${x}%` };
};

const MapView: React.FC<MapViewProps> = ({ items, onMarkerClick, userMode }) => {
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [selectedItem, setSelectedItem] = useState<Candidate | Job | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setLoading(false);
      },
      (error) => {
        console.error("Error getting user location:", error);
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }, []);

  const handleMarkerClick = (e: React.MouseEvent, item: Candidate | Job) => {
    e.stopPropagation();
    setSelectedItem(item);
  };
  
  const isCompany = userMode === 'company';

  if (loading) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center text-white">
        <Loader />
        <p className="mt-2 text-sm">Obtendo sua localização...</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-blue-900/40 rounded-2xl overflow-hidden relative" onClick={() => setSelectedItem(null)}>
      {/* Fake Map Background */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/subtle-carbon.png')] opacity-20"></div>
      <div className="absolute inset-0 border-2 border-brand-neon-blue/20 rounded-2xl"></div>


      {items.map((item) => {
        if (!item.location) return null;
        const position = convertCoordsToPercent(item.location.lat, item.location.lng);
        const imageUrl = 'imageUrl' in item ? item.imageUrl : ('companyLogoUrl' in item ? item.companyLogoUrl : '');
        return (
          <div
            key={item.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
            style={{ top: position.top, left: position.left, zIndex: selectedItem?.id === item.id ? 10 : 1 }}
            onClick={(e) => handleMarkerClick(e, item)}
          >
            <div className={`w-10 h-10 rounded-full border-2 ${isCompany ? 'border-brand-intelligent-purple' : 'border-brand-positive-green'} bg-brand-deep-blue p-0.5 transition-all duration-300 group-hover:scale-110 shadow-lg`}>
              <img src={imageUrl} className="w-full h-full rounded-full object-cover" alt={'name' in item ? item.name : item.company}/>
            </div>
            <div className={`absolute top-1/2 left-1/2 w-12 h-12 rounded-full ${isCompany ? 'bg-brand-intelligent-purple/30' : 'bg-brand-positive-green/30'} -z-10 animate-ping`}></div>
          </div>
        );
      })}
      
      {userLocation && (
        <div
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ ...convertCoordsToPercent(userLocation.lat, userLocation.lng), zIndex: 5 }}
        >
            <div className="w-4 h-4 rounded-full bg-brand-neon-blue border-2 border-white shadow-lg"></div>
            <p className="text-xs text-brand-neon-blue font-bold whitespace-nowrap -ml-4 mt-1">Você</p>
        </div>
      )}

      {selectedItem && (
        <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-md border border-white/20 rounded-xl p-3 flex items-center gap-3 z-20 animate-pop-in" onClick={(e) => e.stopPropagation()}>
          <img src={'imageUrl' in selectedItem ? selectedItem.imageUrl : selectedItem.companyLogoUrl} className="w-14 h-14 rounded-lg object-cover" alt={'name' in selectedItem ? selectedItem.name : selectedItem.company} />
          <div className="flex-grow">
            <p className="font-bold">{'name' in selectedItem ? selectedItem.name : selectedItem.title}</p>
            <p className="text-sm text-gray-300">{'experience' in selectedItem ? selectedItem.experience : selectedItem.company}</p>
          </div>
           <button onClick={() => onMarkerClick(selectedItem)} className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${isCompany ? 'bg-brand-intelligent-purple' : 'bg-brand-positive-green'} text-white`}>
              <svg className="w-6 h-6"><use href="#icon-heart"></use></svg>
           </button>
        </div>
      )}
    </div>
  );
};

export default MapView;
