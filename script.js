const pricing = {
  sedan: {
    compact: { basic: 65, wax: 95, interior: 85, full: 145 },
    mid: { basic: 75, wax: 110, interior: 100, full: 165 },
    full: { basic: 85, wax: 125, interior: 115, full: 190 },
    large: { basic: 95, wax: 140, interior: 130, full: 215 }
  },
  suv: {
    compact: { basic: 75, wax: 105, interior: 95, full: 165 },
    mid: { basic: 85, wax: 120, interior: 110, full: 185 },
    full: { basic: 100, wax: 140, interior: 125, full: 210 },
    large: { basic: 110, wax: 160, interior: 140, full: 240 }
  },
  truck: {
    compact: { basic: 80, wax: 110, interior: 100, full: 170 },
    mid: { basic: 90, wax: 130, interior: 115, full: 195 },
    full: { basic: 105, wax: 150, interior: 130, full: 225 },
    large: { basic: 120, wax: 175, interior: 150, full: 260 }
  },
  van: {
    compact: { basic: 85, wax: 115, interior: 110, full: 180 },
    mid: { basic: 95, wax: 135, interior: 125, full: 200 },
    full: { basic: 110, wax: 160, interior: 140, full: 235 },
    large: { basic: 130, wax: 190, interior: 160, full: 275 }
  },
  luxury: {
    compact: { basic: 95, wax: 140, interior: 120, full: 210 },
    mid: { basic: 110, wax: 165, interior: 140, full: 240 },
    full: { basic: 130, wax: 195, interior: 165, full: 275 },
    large: { basic: 150, wax: 230, interior: 195, full: 315 }
  }
};

const heavyVehiclePricing = {
  cabTruck: { basic: 110, wax: 165, interior: 140, full: 230 }
};

const semiTruckCabInteriorPricing = {
  dayCab: { basic: 105, full: 185, restoration: 275 },
  sleeperCab: { basic: 155, full: 305, restoration: 425 }
};

const truckCabExteriorPricing = {
  basic: 115,
  full: 175,
  wax: 235,
  polishing: 445,
  ceramic: 555
};

const sleeperCabExteriorPricing = {
  basic: 135,
  full: 215,
  wax: 285,
  polishing: 575,
  ceramic: 715
};

const trailerPricing = {
  20: { basic: 125, full: 245, restoration: 445 },
  28: { basic: 145, full: 335, restoration: 615 },
  32: { basic: 165, full: 385, restoration: 705 },
  35: { basic: 185, full: 435, restoration: 795 },
  40: { basic: 205, full: 485, restoration: 885 },
  45: { basic: 225, full: 545, restoration: 995 },
  48: { basic: 245, full: 575, restoration: 1055 },
  53: { basic: 265, full: 635, restoration: 1165 }
};

const trailerLengthOptions = Array.from({ length: 34 }, (_, index) => index + 20);

const trailerTypeLabels = {
  pup: 'Pup trailer',
  dryVan: 'Dry van',
  reefer: 'Reefer',
  flatbed: 'Flatbed',
  stepDeck: 'Step deck',
  lowboy: 'Lowboy',
  tanker: 'Tanker',
  dump: 'Dump trailer',
  carHauler: 'Car hauler',
  livestock: 'Livestock trailer',
  containerChassis: 'Container chassis',
  curtainSide: 'Curtain side'
};

const truckCabAddOnPricing = {
  tv: 15,
  microwave: 20,
  mattress: { 1: 65, 2: 110 },
  closet: 35
};

const sleeperCabAddOnPricing = {
  microwave: 25,
  refrigerator: 35,
  bedMattress: 65,
  carpetsAndFlooring: 55,
  odor: 65,
  additionalWax: 55
};

const carpetCleaningPricing = {
  small: { standard: 125, petHair: 155 },
  van: { standard: 125, petHair: 165 },
  miniVan: { standard: 195, petHair: 225 },
  truck: { standard: 135, petHair: 185 }
};

const standardVehiclePricingCategory = {
  sedan: 'small',
  suv: 'small',
  luxury: 'small',
  van: 'van',
  miniVan: 'miniVan',
  truck: 'truck'
};

function getCarpetCleaningPrice(vehicleType, petHair) {
  const category = standardVehiclePricingCategory[vehicleType];
  return category ? carpetCleaningPricing[category][petHair ? 'petHair' : 'standard'] : 0;
}

const roofCleaningPricing = {
  small: 55,
  van: 125,
  miniVan: 185,
  truck: 85
};

function getRoofCleaningPrice(vehicleType) {
  const category = standardVehiclePricingCategory[vehicleType];
  return category ? roofCleaningPricing[category] : 0;
}

const seatbeltCleaningPricing = {
  small: 45,
  van: 35,
  miniVan: 115,
  truck: 75
};

function getSeatbeltCleaningPrice(vehicleType) {
  const category = standardVehiclePricingCategory[vehicleType];
  return category ? seatbeltCleaningPricing[category] : 0;
}

const engineCleaningPricing = {
  small: 255,
  van: 295,
  miniVan: 315,
  truck: 325
};

function getEngineCleaningPrice(vehicleType) {
  const category = standardVehiclePricingCategory[vehicleType];
  return category ? engineCleaningPricing[category] : 0;
}

const petHairRemovalPricing = {
  small: 65,
  van: 65,
  miniVan: 105,
  truck: 85
};

function getPetHairRemovalPrice(vehicleType) {
  const category = standardVehiclePricingCategory[vehicleType];
  return category ? petHairRemovalPricing[category] : 0;
}

function getTrailerServicePrice(service, trailerLength) {
  const length = Number(trailerLength);
  if (!Number.isFinite(length) || length <= 0) return 0;
  const tierLength = Object.keys(trailerPricing)
    .map(Number)
    .find((tier) => tier >= length);
  return tierLength ? trailerPricing[tierLength][service] || 0 : 0;
}

function getVehicleServicePrice(detail, service) {
  const rates = heavyVehiclePricing[detail.vehicleType];

  if (rates) {
    return rates[service] || 0;
  }

  const vehiclePrices = pricing[
    detail.vehicleType === 'miniVan' ? 'van' : detail.vehicleType
  ];

  if (!vehiclePrices) return 0;

  const size = detail.vehicleSize || 'compact';

  return vehiclePrices[size]?.[service] ?? 0;
}

function getCabExteriorPrice(detail, service) {
  if (detail.vehicleType === 'semiTruck' && detail.semiTruckCabType === 'sleeperCab') {
    return sleeperCabExteriorPricing[service] || 0;
  }
  return truckCabExteriorPricing[service] || 0;
}

function getSemiTruckInteriorPrice(detail) {
  return semiTruckCabInteriorPricing[detail.semiTruckCabType]?.[detail.semiTruckInteriorService] || 0;
}

const conditionFees = {
  light: 20,
  normal: 35,
  heavy: 55
};

const ODOR_REMOVAL_FEE = 65;

const wheelServicePricing = {
  aluminumPolishing: 25
};

const standardWheelServicePricing = {
  basic: 3,
  full: 7,
  polishing: 55,
  restoration: 175
};

const waxCoatingPricing = {
  small: {
    oneMonth: 25,
    threeMonths: 45,
    sixMonths: 85,
    oneYear: 125,
    threeYears: 235
  },
  truck: {
    oneMonth: 35,
    threeMonths: 55,
    sixMonths: 95,
    oneYear: 145,
    threeYears: 255
  }
};

const waxCoatingLabels = {
  oneMonth: '1-month wax coating',
  threeMonths: '3-month wax coating',
  sixMonths: '6-month wax coating',
  oneYear: '1-year wax coating',
  threeYears: '3-year wax coating'
};

function getSeatPrice(seatMaterial, seatCount) {
  const count = Number(seatCount);
  if (!seatMaterial || count < 1 || count > 20) return 0;
  return count * 45;
}

function getWheelCountLabel(count) {
  return `${count} wheel${count === 1 ? '' : 's'}`;
}

const serviceLabel = {
  basic: 'Basic wash',
  wax: 'Wash + wax',
  interior: 'Interior detail',
  full: 'Full detail'
};

const trailerServiceLabel = {
  basic: 'Trailer basic wash',
  full: 'Trailer full detail',
  restoration: 'Trailer restoration'
};

const wheelCleaningLabel = {
  basic: 'Basic wheel cleaning',
  full: 'Full wheel cleaning',
  polishing: 'Wheel polishing',
  ceramic: 'Wheel ceramic coating'
};

const truckCabExteriorServiceLabel = {
  basic: 'Truck cab basic wash',
  full: 'Truck cab full exterior detail',
  wax: 'Truck cab wash + wax',
  polishing: 'Truck cab polishing',
  ceramic: 'Truck cab ceramic coating'
};

const sleeperCabExteriorServiceLabel = {
  basic: 'Sleeper cab basic wash',
  full: 'Sleeper cab full exterior detail',
  wax: 'Sleeper cab wash + wax',
  polishing: 'Sleeper cab polishing',
  ceramic: 'Sleeper cab ceramic coating'
};

const dayCabExteriorServiceLabel = {
  basic: 'Day cab basic wash',
  full: 'Day cab full exterior detail',
  wax: 'Day cab wash + wax'
};

const semiTruckCabInteriorServiceLabel = {
  basic: 'basic interior cleaning',
  full: 'full interior detail',
  restoration: 'intensive interior restoration'
};

const fullSemiTruckCabInteriorInclusions = [
  'Complete vacuuming',
  'Dashboard cleaning',
  'Console cleaning',
  'Door cleaning',
  'Seat cleaning',
  'Carpet cleaning',
  'Floor cleaning',
  'Window cleaning',
  'Glass cleaning',
  'Ventilation grille cleaning'
];

function getSemiTruckCabInteriorServiceLabel(detail) {
  const cabTypeLabel = detail.semiTruckCabType === 'dayCab' ? 'Day cab' : 'Sleeper cab';
  return `${cabTypeLabel} ${semiTruckCabInteriorServiceLabel[detail.semiTruckInteriorService]}`;
}

const fullTruckCabExteriorInclusions = [
  'Wash the cab and rear section',
  'Clean glass and mirrors',
  'Clean the grille, bumper, and brush guard',
  'Clean the fuel tank',
  'Clean steps and accessible storage areas',
  'Clean the wheels',
  'Clean exhaust pipes',
  'Apply exterior protection',
  'Apply tire shine'
];

const vehicleTypeLabel = {
  sedan: 'Sedan',
  suv: 'SUV',
  truck: 'Truck',
  van: 'Van',
  miniVan: 'Mini van',
  luxury: 'Luxury / Premium',
  semiTruck: 'Semi truck',
  cabTruck: 'Cab truck'
};

const heavyVehicleTypes = new Set(['semiTruck', 'cabTruck']);

function getEffectiveVehicleType(vehicleType) {
  return vehicleType === 'dayCab' || vehicleType === 'sleeperCab'
    ? 'semiTruck'
    : vehicleType;
}

function getEffectiveCabType(vehicleType, selectedCabType) {
  if (vehicleType === 'dayCab' || vehicleType === 'sleeperCab') return vehicleType;
  return selectedCabType;
}

function getVehicleServiceLabel(detail, service) {
  if (service === 'interior') {
    if (detail.vehicleType === 'semiTruck' || detail.vehicleType === 'cabTruck') return 'Cab interior detail';
  }
  if (service === 'full') {
    if (detail.vehicleType === 'semiTruck' || detail.vehicleType === 'cabTruck') return 'Full cab detail';
  }
  return serviceLabel[service];
}

function getVehicleTypeDescription(detail) {
  const cabTypeLabel = detail.semiTruckCabType === 'dayCab'
    ? 'Day cab'
    : detail.semiTruckCabType === 'sleeperCab'
      ? 'Sleeper cab'
      : '';
  const label = detail.vehicleType === 'semiTruck' && cabTypeLabel
    ? cabTypeLabel
    : vehicleTypeLabel[detail.vehicleType] || '';
  const trailerLabel = trailerTypeLabels[detail.trailerType] || '';
  const trailerKind = trailerLabel.replace(/ trailer$/i, '').toLowerCase();
  const canHaveTrailer = detail.vehicleType === 'semiTruck' || detail.vehicleType === 'cabTruck';
  if (canHaveTrailer && detail.hasTrailer && detail.trailerType && detail.trailerLength) {
    return `${label} with ${detail.trailerLength} ft ${trailerKind} trailer`;
  }
  if (canHaveTrailer && detail.hasTrailer && detail.trailerType) {
    return `${label} with ${trailerLabel.toLowerCase()}`;
  }
  if (canHaveTrailer && detail.hasTrailer && detail.trailerLength) {
    return `${label} with ${detail.trailerLength} ft trailer`;
  }
  return label;
}

const pricingGuide = [
  { label: 'Basic wash (starting prices)', price: 'Small: $65 · Truck: $80' },
  { label: 'Wash + wax (standard vehicles)', price: '$95-$230 depending on vehicle type and size' },
  { label: 'Wax coating (1 month / 3 months / 6 months / 1 year / 3 years)', price: 'Small: $25 / $45 / $85 / $125 / $235 · Truck: $35 / $55 / $95 / $145 / $255' },
  { label: 'Interior detail (standard vehicles)', price: '$85-$195 depending on vehicle type and size' },
  { label: 'Full detail (standard vehicles)', price: '$145-$315 depending on vehicle type and size' },
  { label: 'Seat cleaning / deep detailing', price: '$45 per seat' },
  { label: 'Van trunk', price: '$105' },
  { label: 'Mini van trunk', price: '$160' },
  { label: 'Carpet cleaning (Small / Van / Mini van / Truck)', price: '$125 / $125 / $195 / $135 · With pet hair: $155 / $165 / $225 / $185' },
  { label: 'Car roof cleaning (Small / Van / Mini van / Truck)', price: '$55 / $125 / $185 / $85' },
  { label: 'Car seatbelt cleaning (Small / Van / Mini van / Truck)', price: '$45 / $35 / $115 / $75' },
  { label: 'Engine cleaning (Small / Van / Mini van / Truck)', price: '$255 / $295 / $315 / $325' },
  { label: 'Pet hair removal (Small / Van / Mini van / Truck)', price: '$65 / $65 / $105 / $85' },
  { label: 'Odor treatment (all regular vehicles)', price: '$65' },
  { label: 'Truck cab basic wash / full exterior detail / wash + wax / polishing / ceramic coating', price: '$115 / $175 / $235 / $445 / $555' },
  { label: 'Day cab basic wash / full exterior detail / wash + wax / polishing / ceramic coating', price: '$115 / $175 / $235 / $445 / $555' },
  { label: 'Sleeper cab basic wash / full exterior detail / wash + wax / polishing / ceramic coating', price: '$135 / $215 / $285 / $575 / $715' },
  { label: 'Cab truck interior detail / full cab detail package', price: '$140 / $230' },
  { label: 'Day cab interior (basic / full / intensive restoration)', price: '$105 / $185 / $275' },
  { label: 'Sleeper cab interior (basic / full / intensive restoration)', price: '$155 / $305 / $425' },
  { label: 'Wheel cleaning', price: 'Basic: $3 per wheel · Full: $7 per wheel . Aluminum Wheel Polishing: $55 per wheel . Aluminum WheelRestoration: $175 per wheel' },
  { label: 'Aluminum wheel polishing', price: '$25 per wheel' },
  { label: 'Trailer 20 ft', price: 'Basic $125 · Full $245 · Restoration $445' },
  { label: 'Trailer 28 ft', price: 'Basic $145 · Full $335 · Restoration $615' },
  { label: 'Trailer 32 ft', price: 'Basic $165 · Full $385 · Restoration $705' },
  { label: 'Trailer 35 ft', price: 'Basic $185 · Full $435 · Restoration $795' },
  { label: 'Trailer 40 ft', price: 'Basic $205 · Full $485 · Restoration $885' },
  { label: 'Trailer 45 ft', price: 'Basic $225 · Full $545 · Restoration $995' },
  { label: 'Trailer 48 ft', price: 'Basic $245 · Full $575 · Restoration $1,055' },
  { label: 'Trailer 53 ft', price: 'Basic $265 · Full $635 · Restoration $1,165' },
  { label: 'TV screen cleaning', price: '$15 each' },
  { label: 'Microwave cleaning', price: '$20 each' },
  { label: 'Mattress cleaning', price: '$65 one / $110 for two' },
  { label: 'Sleeper cab microwave cleaning', price: '$25 each' },
  { label: 'Sleeper cab refrigerator cleaning', price: '$35' },
  { label: 'Sleeper cab bed/mattress cleaning (1 / 2)', price: '$65 / $130' },
  { label: 'Cab truck / sleeper cab closet cleaning', price: '$35 each (up to 2)' },
  { label: 'Sleeper cab carpets and flooring add-on', price: '$55' },
  { label: 'Sleeper cab odor treatment', price: '$65' },
  { label: 'Additional sleeper cab wax', price: '$55' }
];

const SHOP_LOCATION = {
  latitude: 34.5668,
  longitude: -80.9045,
  city: 'Great Falls'
};

let addressLookupTimer;
let addressLookupController;
let travelOrigin = SHOP_LOCATION;

function useDeviceLocation() {
  if (!navigator.geolocation) {
    travelOrigin = SHOP_LOCATION;
    const distanceInput = document.getElementById('distanceMiles');
    if (distanceInput) distanceInput.value = '0';
    calculateQuote();
    setGpsStatus('This browser does not support device location. Distance estimates will use Great Falls.', 'error');
    return;
  }

  clearTimeout(addressLookupTimer);
  addressLookupController?.abort();
  const distanceInput = document.getElementById('distanceMiles');
  if (distanceInput) distanceInput.value = '0';
  calculateQuote();
  setGpsStatus('Requesting location permission…', 'loading');
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
        travelOrigin = SHOP_LOCATION;
        if (distanceInput) distanceInput.value = '0';
        calculateQuote();
        setGpsStatus('This device did not provide a valid location. Distance estimates will use Great Falls.', 'error');
        return;
      }

      travelOrigin = { latitude, longitude, city: SHOP_LOCATION.city };
      const address = document.getElementById('customerAddress')?.value.trim() || '';
      if (address) {
        calculateDrivingDistance(address);
      } else {
        setGpsStatus('Device location is ready for private distance calculations. Enter a service address to get a driving estimate.', 'success');
      }
    },
    (error) => {
      const reason = error.code === error.PERMISSION_DENIED
        ? 'Allow location access in your browser to use this device for distance calculations.'
        : error.code === error.POSITION_UNAVAILABLE
          ? 'This device could not determine its location.'
          : 'The location request timed out.';
      travelOrigin = SHOP_LOCATION;
      if (distanceInput) distanceInput.value = '0';
      calculateQuote();
      setGpsStatus(`${reason} Distance estimates will use Great Falls.`, 'error');
    },
    { enableHighAccuracy: true, timeout: 12000, maximumAge: 300000 }
  );
}

function setGpsStatus(message, state = '') {
  const status = document.getElementById('gpsStatus');
  if (!status) return;
  status.textContent = message;
  status.classList.remove('loading', 'success', 'error');
  if (state) status.classList.add(state);
}

async function calculateDrivingDistance(address) {
  const normalizedAddress = address.trim();
  const distanceInput = document.getElementById('distanceMiles');
  if (!normalizedAddress || !distanceInput) return;

  addressLookupController?.abort();
  const controller = new AbortController();
  addressLookupController = controller;
  distanceInput.value = '0';

  if (/^\d+(?:\s*[-–]\s*\d+)?$/.test(normalizedAddress)) {
    setGpsStatus('Enter a full street address, including the street name and city, to calculate mobile distance.', 'error');
    calculateQuote();
    return;
  }

  setGpsStatus('Finding your address and calculating driving distance…', 'loading');
  calculateQuote();

  try {
    const geocodeUrl = new URL('https://nominatim.openstreetmap.org/search');
    geocodeUrl.search = new URLSearchParams({
      format: 'jsonv2',
      limit: '1',
      countrycodes: 'us',
      addressdetails: '1',
      q: normalizedAddress
    }).toString();
    const geocodeResponse = await fetch(geocodeUrl, {
      signal: controller.signal,
      headers: { Accept: 'application/json' }
    });
    if (!geocodeResponse.ok) {
      throw new Error(`Address lookup failed (${geocodeResponse.status}).`);
    }

    const locations = await geocodeResponse.json();
    if (!Array.isArray(locations) || locations.length === 0) {
      setGpsStatus('We could not find that address. Check the street, city, and state.', 'error');
      return;
    }

    const matchedAddress = locations[0].address;
    const hasStreet = matchedAddress && (
      matchedAddress.road ||
      matchedAddress.pedestrian ||
      matchedAddress.footway ||
      matchedAddress.residential ||
      matchedAddress.highway
    );
    if (!hasStreet) {
      setGpsStatus('We could not verify a street address. Enter the street name and city to calculate mobile distance.', 'error');
      return;
    }

    const latitude = Number(locations[0].lat);
    const longitude = Number(locations[0].lon);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      throw new Error('Address lookup returned invalid coordinates.');
    }

    const routeUrl = new URL(
      `https://router.project-osrm.org/route/v1/driving/${travelOrigin.longitude},${travelOrigin.latitude};${longitude},${latitude}`
    );
    routeUrl.search = new URLSearchParams({ overview: 'false' }).toString();
    const routeResponse = await fetch(routeUrl, {
      signal: controller.signal,
      headers: { Accept: 'application/json' }
    });
    if (!routeResponse.ok) {
      throw new Error(`Driving route lookup failed (${routeResponse.status}).`);
    }

    const routeData = await routeResponse.json();
    const routeMeters = routeData.routes?.[0]?.distance;
    if (routeData.code !== 'Ok' || !Number.isFinite(routeMeters)) {
      setGpsStatus('We could not calculate a driving route to that address. Check the address and try again.', 'error');
      return;
    }

    const distanceMiles = routeMeters / 1609.344;
    distanceInput.value = String(distanceMiles);
    setGpsStatus(`About ${distanceMiles.toFixed(1)} driving miles from ${SHOP_LOCATION.city}.`, 'success');
    calculateQuote();
  } catch (error) {
    if (error.name === 'AbortError') return;
    console.error('Unable to calculate driving distance:', error);
    setGpsStatus('Distance lookup is unavailable right now. Please try again or contact us for a mobile-service estimate.', 'error');
  }
}

function scheduleDrivingDistanceLookup() {
  const addressInput = document.getElementById('customerAddress');
  const distanceInput = document.getElementById('distanceMiles');
  if (!addressInput || !distanceInput) return;

  clearTimeout(addressLookupTimer);
  addressLookupController?.abort();
  distanceInput.value = '0';

  const address = addressInput.value.trim();
  if (!address) {
    setGpsStatus('Enter an address to calculate driving distance from Great Falls.');
    calculateQuote();
    return;
  }

  setGpsStatus('Address changed. Calculating driving distance…', 'loading');
  addressLookupTimer = setTimeout(() => calculateDrivingDistance(address), 700);
}

function setAppointmentDateMinimum() {
  const dateInput = document.getElementById('appointmentDate');
  if (!dateInput) return;

  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  dateInput.min = `${today.getFullYear()}-${month}-${day}`;
}

const appointmentTimeRangeError = 'Choose a time in 30-minute intervals from 8:00AM to 5:00PM.';

function isAppointmentTimeWithinHours(time) {
  const match = /^(\d{2}):(\d{2})$/.exec(time);
  if (!match) return false;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  const appointmentMinutes = hours * 60 + minutes;
  return appointmentMinutes >= 8 * 60 &&
    appointmentMinutes <= 17 * 60 &&
    minutes % 30 === 0;
}

function handleAppointmentTimeChange() {
  const timeInput = document.getElementById('appointmentTime');
  if (!timeInput?.value) return;

  if (isAppointmentTimeWithinHours(timeInput.value)) {
    hideWin95Error();
  } else {
    showWin95Error(appointmentTimeRangeError);
  }
}

function validateAppointmentRequest() {
  const dateInput = document.getElementById('appointmentDate');
  const timeInput = document.getElementById('appointmentTime');
  if (!dateInput || !timeInput) return false;

  const today = new Date();
  const earliestDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const appointmentDate = dateInput.value;
  const appointmentTime = timeInput.value;

  if (!appointmentDate) {
    showWin95Error('Please choose an appointment date. Appointments are available every day, Monday through Sunday.');
    return false;
  }

  if (appointmentDate < earliestDate) {
    showWin95Error('Please choose today or a future date for your appointment.');
    return false;
  }

  if (!appointmentTime) {
    showWin95Error('Please choose an appointment time between 8:00 AM and 5:00 PM.');
    return false;
  }

  if (!isAppointmentTimeWithinHours(appointmentTime)) {
    showWin95Error(appointmentTimeRangeError);
    return false;
  }

  return true;
}

const vehicleModelsByMake = {
  Acura: ['ILX', 'MDX', 'RDX', 'TLX', 'Other'],
  'Alfa Romeo': ['Giulia', 'Stelvio', 'Other'],
  'Aston Martin': ['DB11', 'Vantage', 'Other'],
  Audi: ['A3', 'A4', 'A5', 'A6', 'A7', 'A8', 'Q3', 'Q4', 'Q5', 'Q7', 'Q8', 'R8', 'Other'],
  Bentley: ['Bentayga', 'Continental', 'Flying Spur', 'Other'],
  BMW: ['1 Series', '3 Series', '5 Series', '7 Series', 'X1', 'X3', 'X5', 'X6', 'X7', 'Z4', 'M3', 'M5', 'Other'],
  Buick: ['Encore', 'Encore GX', 'Enclave', 'Envista', 'LaCrosse', 'Other'],
  Cadillac: ['CT4', 'CT5', 'Escalade', 'XT4', 'XT5', 'XT6', 'Other'],
  Chevrolet: ['Camaro', 'Corvette', 'Cruze', 'Equinox', 'Impala', 'Malibu', 'Silverado', 'Sonic', 'Suburban', 'Tahoe', 'Traverse', 'Trax', 'Volt', 'Other'],
  Chrysler: ['300', 'Pacifica', 'Prowler', '200', 'Other'],
  Dodge: ['Charger', 'Challenger', 'Durango', 'Journey', "Caravan", 'Other'],
  Ferrari: ['488', 'F8', 'Roma', 'SF90', 'Other'],
  Fiat: ['500', '500L', '500X', 'Other'],
  Ford: ['Bronco', 'Escape', 'Expedition', 'Explorer', 'F-150', 'F-250', 'F-350', 'Fiesta', 'Focus', 'Fusion', 'Mustang', 'Maverick', 'Ranger', 'Transit', 'Other'],
  Genesis: ['G70', 'G80', 'G90', 'GV60', 'GV70', 'GV80', 'Other'],
  GMC: ['Acadia', 'Canyon', 'Sierra', 'Terrain', 'Yukon', 'Other'],
  Freightliner: ['Cascadia', 'Columbia', 'Coronado', 'M2', 'Other'],
  Honda: ['Accord', 'Civic', 'CR-V', 'Fit', 'HR-V', 'Insight', 'Odyssey', 'Pilot', 'Ridgeline', 'Passport', 'Other'],
  Hyundai: ['Accent', 'Elantra', 'Ioniq', 'Kona', 'Palisade', 'Santa Fe', 'Sonata', 'Sportage', 'Tucson', 'Veloster', 'Venue', 'Other'],
  Infiniti: ['Q50', 'Q60', 'QX50', 'QX55', 'QX60', 'QX80', 'Other'],
  International: ['LT Series', 'LoneStar', 'MV Series', 'ProStar', 'Other'],
  Jaguar: ['E-PACE', 'F-PACE', 'F-TYPE', 'XE', 'XF', 'XJ', 'Other'],
  Jeep: ['Cherokee', 'Compass', 'Grand Cherokee', 'Renegade', 'Wrangler', 'Gladiator', 'Other'],
  Kia: ['Carnival', 'EV6', 'Forte', 'K5', 'Niro', 'Optima', 'Rio', 'Sorento', 'Soul', 'Sportage', 'Stinger', 'Telluride', 'Other'],
  Kenworth: ['T680', 'T880', 'W900', 'Other'],
  Lamborghini: ['Aventador', 'Huracan', 'Urus', 'Other'],
  'Land Rover': ['Defender', 'Discovery', 'Range Rover', 'Range Rover Evoque', 'Range Rover Sport', 'Range Rover Velar', 'Other'],
  Lexus: ['ES', 'GS', 'GX', 'IS', 'LX', 'NX', 'RX', 'TX', 'UX', 'Other'],
  Lincoln: ['Aviator', 'Corsair', 'Nautilus', 'Navigator', 'Other'],
  Lotus: ['Elise', 'Evora', 'Exige', 'Other'],
  Maserati: ['Ghibli', 'Levante', 'Quattroporte', 'Other'],
  Mazda: ['3', '6', 'CX-3', 'CX-5', 'CX-9', 'Miata', 'Mazda2', 'Mazda3', 'Mazda6', 'MX-5', 'Other'],
  Mack: ['Anthem', 'Granite', 'Pinnacle', 'Other'],
  McLaren: ['570S', '720S', 'Artura', 'Other'],
  'Mercedes-Benz': ['A-Class', 'C-Class', 'E-Class', 'G-Class', 'GLA', 'GLB', 'GLC', 'GLE', 'GLS', 'S-Class', 'AMG GT', 'Other'],
  MINI: ['Clubman', 'Cooper', 'Countryman', 'Hardtop', 'Other'],
  Mitsubishi: ['Eclipse', 'Lancer', 'Mirage', 'Outlander', 'Outlander Sport', 'Other'],
  Nissan: ['370Z', 'Altima', 'Frontier', 'GT-R', 'Leaf', 'Maxima', 'Murano', 'Pathfinder', 'Quest', 'Rogue', 'Sentra', 'Titan', 'Versa', 'Xterra', 'Other'],
  Porsche: ['911', '718 Boxster', '718 Cayman', 'Cayenne', 'Macan', 'Panther', 'Taycan', 'Other'],
  Peterbilt: ['Model 389', 'Model 579', 'Model 567', 'Other'],
  RAM: ['1500', '2500', '3500', 'ProMaster', 'Other'],
  'Rolls-Royce': ['Ghost', 'Phantom', 'Wraith', 'Other'],
  Subaru: ['Ascent', 'BRZ', 'Crosstrek', 'Forester', 'Impreza', 'Legacy', 'Outback', 'WRX', 'Other'],
  Tesla: ['Model 3', 'Model S', 'Model X', 'Model Y', 'Roadster', 'Other'],
  Toyota: ['4Runner', 'Avalon', 'Camry', 'Corolla', 'Crown', 'Highlander', 'Land Cruiser', 'Prius', 'RAV4', 'Sequoia', 'Sienna', 'Supra', 'Tacoma', 'Tundra', 'Yaris', 'Other'],
  Volkswagen: ['Beetle', 'Golf', 'Jetta', 'Passat', 'Tiguan', 'Touareg', 'Atlas', 'ID.4', 'Other'],
  Volvo: ['S60', 'S80', 'V60', 'V70', 'XC40', 'XC60', 'XC90','VNL', 'Other'],
  Other: ['Other']
};

const vehicleModelFirstYear = {
  Acura: { ILX: 2013, MDX: 2001, RDX: 2007, TLX: 2015 },
  'Alfa Romeo': { Giulia: 2017, Stelvio: 2018 },
  'Aston Martin': { DB11: 2017, Vantage: 2006 },
  Audi: { A3: 1996, A4: 1996, A5: 2008, A6: 1995, A7: 2012, A8: 1997, Q3: 2015, Q4: 2022, Q5: 2009, Q7: 2007, Q8: 2019, R8: 2008 },
  Bentley: { Bentayga: 2017, Continental: 2004, 'Flying Spur': 2006 },
  BMW: { '1 Series': 2008, '3 Series': 1990, '5 Series': 1990, '7 Series': 1990, X1: 2013, X3: 2004, X5: 2000, X6: 2008, X7: 2019, Z4: 2003, M3: 1990, M5: 1990 },
  Buick: { Encore: 2013, 'Encore GX': 2020, Enclave: 2008, Envista: 2024, LaCrosse: 2005 },
  Cadillac: { CT4: 2020, CT5: 2020, Escalade: 1999, XT4: 2019, XT5: 2017, XT6: 2020 },
  Chevrolet: { Camaro: 1990, Corvette: 1990, Cruze: 2011, Equinox: 2005, Impala: 1990, Malibu: 1990, Silverado: 1999, Sonic: 2012, Suburban: 1990, Tahoe: 1995, Traverse: 2009, Trax: 2013, Volt: 2011 },
  Chrysler: { '200': 2011, Pacifica: 2004, Prowler: 1997, '300': 2005 },
  Dodge: { Charger: 1966, Challenger: 1970, Durango: 1998, Journey: 2009 },
  Ferrari: { '488': 2016, F8: 2020, Roma: 2021, SF90: 2021 },
  Fiat: { '500': 2012, '500L': 2014, '500X': 2016 },
  Ford: { Bronco: 1990, Escape: 2001, Expedition: 1997, Explorer: 1991, 'F-150': 1990, 'F-250': 1990, 'F-350': 1990, Fiesta: 2011, Focus: 2000, Fusion: 2006, Mustang: 1990, Maverick: 2022, Ranger: 1990, Transit: 2015 },
  Genesis: { G70: 2019, G80: 2017, G90: 2017, GV60: 2023, GV70: 2022, GV80: 2021 },
  GMC: { Acadia: 2007, Canyon: 2004, Sierra: 1990, Terrain: 2010, Yukon: 1992 },
  Honda: { Accord: 1990, Civic: 1990, 'CR-V': 1997, Fit: 2007, 'HR-V': 2016, Insight: 2000, Odyssey: 1995, Pilot: 2003, Ridgeline: 2006, Passport: 1994 },
  Hyundai: { Accent: 1995, Elantra: 1992, Ioniq: 2017, Kona: 2018, Palisade: 2020, 'Santa Fe': 2001, Sonata: 1990, Sportage: 1995, Tucson: 2005, Veloster: 2012, Venue: 2020 },
  Infiniti: { Q50: 2014, Q60: 2017, QX50: 2008, QX55: 2022, QX60: 2013, QX80: 2011 },
  Jaguar: { 'E-PACE': 2018, 'F-PACE': 2017, 'F-TYPE': 2014, XE: 2017, XF: 2009, XJ: 1990 },
  Jeep: { Cherokee: 1990, Compass: 2007, 'Grand Cherokee': 1993, Renegade: 2015, Wrangler: 1987, Gladiator: 2020 },
  Kia: { Carnival: 2022, EV6: 2022, Forte: 2010, K5: 2021, Niro: 2017, Optima: 2001, Rio: 2001, Sorento: 2003, Soul: 2010, Sportage: 1995, Stinger: 2018, Telluride: 2020 },
  Lamborghini: { Aventador: 2012, Huracan: 2015, Urus: 2019 },
  'Land Rover': { Defender: 1993, Discovery: 1994, 'Range Rover': 1990, 'Range Rover Evoque': 2012, 'Range Rover Sport': 2006, 'Range Rover Velar': 2018 },
  Lexus: { ES: 1990, GS: 1993, GX: 2003, IS: 2001, LX: 1996, NX: 2015, RX: 1999, TX: 2024, UX: 2019 },
  Lincoln: { Aviator: 2003, Corsair: 2020, Nautilus: 2019, Navigator: 1998 },
  Lotus: { Elise: 2005, Evora: 2010, Exige: 2006 },
  Maserati: { Ghibli: 2014, Levante: 2017, Quattroporte: 1990 },
  Mazda: { '3': 2004, '6': 2003, 'CX-3': 2016, 'CX-5': 2013, 'CX-9': 2007, Miata: 1990, Mazda2: 2011, Mazda3: 2004, Mazda6: 2003, 'MX-5': 1990 },
  McLaren: { '570S': 2016, '720S': 2018, Artura: 2023 },
  'Mercedes-Benz': { 'A-Class': 2019, 'C-Class': 1994, 'E-Class': 1994, 'G-Class': 2002, GLA: 2015, GLB: 2020, GLC: 2016, GLE: 1998, GLS: 2007, 'S-Class': 1990, 'AMG GT': 2016 },
  MINI: { Clubman: 2008, Cooper: 2002, Countryman: 2011, Hardtop: 2002 },
  Mitsubishi: { Eclipse: 1990, Lancer: 2002, Mirage: 1990, Outlander: 2003, 'Outlander Sport': 2011 },
  Nissan: { '370Z': 2009, Altima: 1993, Frontier: 1998, 'GT-R': 2009, Leaf: 2011, Maxima: 1990, Murano: 2003, Pathfinder: 1990, Quest: 1993, Rogue: 2008, Sentra: 1990, Titan: 2004, Versa: 2007, Xterra: 2000 },
  Porsche: { '911': 1990, '718 Boxster': 2017, '718 Cayman': 2017, Cayenne: 2003, Macan: 2015, Panther: 2010, Taycan: 2020 },
  RAM: { '1500': 1994, '2500': 1994, '3500': 1994, ProMaster: 2014 },
  'Rolls-Royce': { Ghost: 2010, Phantom: 2004, Wraith: 2014 },
  Subaru: { Ascent: 2019, BRZ: 2013, Crosstrek: 2013, Forester: 1998, Impreza: 1993, Legacy: 1990, Outback: 1995, WRX: 2002 },
  Tesla: { 'Model 3': 2017, 'Model S': 2012, 'Model X': 2015, 'Model Y': 2020, Roadster: 2008 },
  Toyota: { '4Runner': 1990, Avalon: 1995, Camry: 1990, Corolla: 1990, Crown: 2023, Highlander: 2001, 'Land Cruiser': 1990, Prius: 2001, RAV4: 1996, Sequoia: 2001, Sienna: 1998, Supra: 1990, Tacoma: 1995, Tundra: 2000, Yaris: 2007 },
  Volkswagen: { Beetle: 1998, Golf: 1990, Jetta: 1990, Passat: 1990, Tiguan: 2009, Touareg: 2004, Atlas: 2018, 'ID.4': 2021 },
  Volvo: { S60: 2001, S80: 1999, V60: 2015, V70: 1997, XC40: 2019, XC60: 2010, XC90: 2003 }
};

function getVehicleModelFirstYear(make, model) {
  const currentYear = new Date().getFullYear();
  return Math.min(vehicleModelFirstYear[make]?.[model] || 1990, currentYear);
}

function populateVehicleIdentityFields() {
  const container = document.getElementById('vehicleIdentityFields');
  if (!container) return;
  const vehicleCount = Number(document.getElementById('vehicleCount')?.value || 1);
  const previousValues = Array.from(document.querySelectorAll('.vehicle-identity-row')).map((row) => ({
    make: row.querySelector('.vehicle-make')?.value || '',
    model: row.querySelector('.vehicle-model')?.value || '',
    year: row.querySelector('.vehicle-year')?.value || '',
    customModel: row.querySelector('.custom-vehicle-model')?.value || ''
  }));
  container.replaceChildren();

  for (let index = 0; index < vehicleCount; index += 1) {
    const values = previousValues[index] || {};
    const row = document.createElement('div');
    row.className = 'vehicle-identity-row';

    const title = document.createElement('h3');
    title.textContent = `Vehicle ${index + 1}`;
    row.appendChild(title);

    const makeLabel = document.createElement('label');
    makeLabel.textContent = 'Vehicle brand';
    const makeSelect = document.createElement('select');
    makeSelect.className = 'vehicle-make';
    makeSelect.id = index === 0 ? 'vehicleMake' : `vehicleMake${index + 1}`;
    makeSelect.innerHTML = '<option value="">Select make</option>' + Object.keys(vehicleModelsByMake)
      .map((make) => `<option value="${make}">${make}</option>`).join('');
    makeSelect.value = values.make || '';
    makeLabel.appendChild(makeSelect);

    const modelLabel = document.createElement('label');
    modelLabel.textContent = 'Vehicle model';
    const modelSelect = document.createElement('select');
    modelSelect.className = 'vehicle-model';
    modelSelect.id = index === 0 ? 'vehicleModel' : `vehicleModel${index + 1}`;
    modelLabel.appendChild(modelSelect);

    const yearLabel = document.createElement('label');
    yearLabel.textContent = 'Model year';
    const yearSelect = document.createElement('select');
    yearSelect.className = 'vehicle-year';
    yearSelect.id = index === 0 ? 'vehicleYear' : `vehicleYear${index + 1}`;
    yearLabel.appendChild(yearSelect);

    const customLabel = document.createElement('label');
    customLabel.className = 'hidden custom-model-label';
    customLabel.textContent = 'Other vehicle model';
    const customInput = document.createElement('input');
    customInput.className = 'custom-vehicle-model';
    customInput.id = index === 0 ? 'customVehicleModel' : `customVehicleModel${index + 1}`;
    customInput.placeholder = 'Type the exact model';
    customInput.value = values.customModel || '';
    customLabel.appendChild(customInput);

    row.append(makeLabel, modelLabel, yearLabel, customLabel);
    container.appendChild(row);

    function updateModelOptions() {
      const models = vehicleModelsByMake[makeSelect.value || 'Other'] || ['Other'];
      modelSelect.innerHTML = '<option value="">Select model</option>' + models
        .map((model) => `<option value="${model}">${model}</option>`).join('');
      modelSelect.value = values.model && models.includes(values.model) ? values.model : '';
      customLabel.classList.toggle('hidden', modelSelect.value !== 'Other');
      updateYearOptions();
    }

    function updateYearOptions() {
      const firstYear = getVehicleModelFirstYear(makeSelect.value, modelSelect.value);
      const lastYear = new Date().getFullYear();
      const previousYear = Number(yearSelect.value || values.year);
      yearSelect.innerHTML = `<option value="">Select year (${firstYear} or newer)</option>` +
        Array.from({ length: Math.max(0, lastYear - firstYear + 1) }, (_, yearIndex) => {
          const year = firstYear + yearIndex;
          return `<option value="${year}">${year}</option>`;
        }).join('');
      yearSelect.value = previousYear >= firstYear && previousYear <= lastYear ? String(previousYear) : '';
    }

    updateModelOptions();
    makeSelect.addEventListener('change', () => {
      values.model = '';
      updateModelOptions();
      calculateQuote();
    });
    modelSelect.addEventListener('change', () => {
      values.model = modelSelect.value;
      customLabel.classList.toggle('hidden', modelSelect.value !== 'Other');
      updateYearOptions();
      calculateQuote();
    });
    yearSelect.addEventListener('change', calculateQuote);
    customInput.addEventListener('input', calculateQuote);
  }
}

function populateVehicleServiceFields() {
  const container = document.getElementById('vehicleServiceFields');
  if (!container) return;
  const vehicleCount = Number(document.getElementById('vehicleCount')?.value || 1);
  const identityRows = Array.from(document.querySelectorAll('.vehicle-identity-row'));
  const previousValues = Array.from(container.querySelectorAll('.vehicle-service-panel')).map((panel) => ({
    type: panel.querySelector('.vehicle-type')?.value || '',
    size: panel.querySelector('.vehicle-size')?.value || '',
    hasTrailer: panel.querySelector('.has-trailer')?.checked || false,
    trailerType: panel.querySelector('.trailer-type')?.value || '',
    trailerLength: panel.querySelector('.trailer-length')?.value || '',
    trailerService: panel.querySelector('.trailer-service')?.value || '',
    trailerWheelPackageOnly: panel.querySelector('.trailer-wheel-package-only')?.checked || false,
    trailerWheelCleaning: panel.querySelector('.trailer-wheel-cleaning')?.value || '',
    trailerWheelCount: panel.querySelector('.trailer-wheel-count')?.value || '',
    trailerAluminumWheelPolishing: panel.querySelector('.trailer-aluminum-wheel-polishing')?.checked || false,
    truckCabExteriorService: panel.querySelector('.truck-cab-exterior-service')?.value || '',
    cabTruckWheelPackageOnly: panel.querySelector('.cab-truck-wheel-package-only')?.checked || false,
    truckCabExteriorWax: panel.querySelector('.truck-cab-exterior-wax')?.checked || false,
    truckCabExteriorPolishing: panel.querySelector('.truck-cab-exterior-polishing')?.checked || false,
    truckCabExteriorCeramic: panel.querySelector('.truck-cab-exterior-ceramic')?.checked || false,
    cabExteriorPolishing: panel.querySelector('.cab-exterior-polishing')?.checked || false,
    cabExteriorCeramic: panel.querySelector('.cab-exterior-ceramic')?.checked || false,
    dayCabExteriorService: panel.querySelector('.day-cab-exterior-service')?.value || '',
    sleeperCabExteriorService: panel.querySelector('.sleeper-cab-exterior-service')?.value || '',
    semiTruckCabType: panel.querySelector('.semi-truck-cab-type')?.value || '',
    semiTruckWheelPackageOnly: panel.querySelector('.semi-truck-wheel-package-only')?.checked || false,
    semiTruckInteriorService: panel.querySelector('.semi-truck-interior-service')?.value || '',
    sleeperRefrigerator: panel.querySelector('.sleeper-refrigerator')?.checked || false,
    sleeperBedMattressCount: panel.querySelector('.sleeper-bed-mattress-count')?.value || '',
    closetCount: panel.querySelector('.closet-count')?.value || '',
    sleeperCarpetsAndFlooring: panel.querySelector('.sleeper-carpets-flooring')?.checked || false,
    sleeperAdditionalWax: panel.querySelector('.sleeper-additional-wax')?.checked || false,
    dayCabAdditionalWax: panel.querySelector('.day-cab-additional-wax')?.checked || false,
    wheelCleaning: panel.querySelector('.wheel-cleaning')?.value || '',
    wheelCount: panel.querySelector('.wheel-count')?.value || '',
    aluminumWheelPolishing: panel.querySelector('.aluminum-wheel-polishing')?.checked || false,
    engineCleaning: panel.querySelector('.engine-cleaning')?.checked || false,
    waxCoatingDuration: panel.querySelector('.wax-coating-duration')?.value || '',
    exterior: panel.querySelector('.exterior-service')?.value || '',
    interior: panel.querySelector('.interior-service')?.value || '',
    fullDetail: panel.querySelector('.full-detail')?.checked || false,
    seatsOnly: panel.querySelector('.seats-only-package')?.checked || false,
    tvCount: panel.querySelector('.tv-count')?.value || '',
    microwaveCount: panel.querySelector('.microwave-count')?.value || '',
    mattressCount: panel.querySelector('.mattress-count')?.value || '',
    seatMaterial: panel.querySelector('.seat-material')?.value || '',
    seatCount: panel.querySelector('.seat-count')?.value || '',
    condition: panel.querySelector('.condition')?.value || '',
    carpetCleaning: panel.querySelector('.carpet-cleaning')?.checked || false,
    roofCleaning: panel.querySelector('.roof-cleaning')?.checked || false,
    seatbeltCleaning: panel.querySelector('.seatbelt-cleaning')?.checked || false,
    petHair: panel.querySelector('.pet-hair')?.checked || false,
    odor: panel.querySelector('.odor')?.checked || false
  }));
  container.replaceChildren();

  const options = {
    type: [['', 'Select vehicle type'], ['sedan', 'Sedan'], ['suv', 'SUV'], ['truck', 'Truck'], ['van', 'Van'], ['miniVan', 'Mini van'], ['luxury', 'Luxury / Premium'], ['dayCab', 'Day cab'], ['sleeperCab', 'Sleeper cab']],
    size: [['', 'Select vehicle size'], ['compact', 'Compact'], ['mid', 'Mid-size'], ['full', 'Full-size'], ['large', 'Large / Extra Large']],
   exterior: [
  ['', 'No exterior service'],
  ['basic', 'Basic wash'],
  ['wax', 'Wash + wax'],
  ['full', 'Full exterior detail']
],
    waxCoatingDuration: [
      ['', 'No wax coating'],
      ['oneMonth', '1 month'],
      ['threeMonths', '3 months'],
      ['sixMonths', '6 months'],
      ['oneYear', '1 year'],
      ['threeYears', '3 years']
    ],
    interior: [['', 'No interior service'], ['interior', 'Interior detail']],
    trailerService: [['', 'Select trailer service'], ['basic', 'Basic'], ['full', 'Full'], ['restoration', 'Restoration']],
    trailerWheelCleaning: [['', 'No trailer wheel cleaning'], ['basic', 'Basic'], ['full', 'Full']],
    truckCabExteriorService: [
      ['', 'No truck cab exterior service'],
      ['basic', 'Basic wash'],
      ['full', 'Full exterior detail']
    ],
    dayCabExteriorService: [
      ['', 'No day cab exterior service'],
      ['basic', 'Basic service'],
      ['full', 'Full exterior detail'],
      ['wax', 'Wash + wax']
    ],
    semiTruckCabType: [['', 'Select cab type'], ['dayCab', 'Day cab'], ['sleeperCab', 'Sleeper cab']],
    semiTruckInteriorService: [
      ['', 'No cab interior service'],
      ['basic', 'Basic interior clean (select cab type first)'],
      ['full', 'Full interior detail (select cab type first)'],
      ['restoration', 'Intensive restoration (select cab type first)']
    ],
    sleeperBedMattressCount: [
      ['', 'No bed/mattress cleaning'],
      ['1', '1 bed/mattress'],
      ['2', '2 beds/mattresses']
    ],
    closetCount: [['', 'No closet cleaning'], ['1', '1 closet'], ['2', '2 closets']],
    sleeperCabExteriorService: [
      ['', 'No sleeper cab exterior service'],
      ['basic', 'Basic wash'],
      ['full', 'Full exterior detail'],
      ['wax', 'Wash + wax']
    ],
    wheelCleaning: [
  ['', 'No wheel cleaning'],
  ['basic', 'Basic wheel cleaning'],
  ['full', 'Full wheel cleaning'],
  ['polishing', 'Aluminum wheel polishing'],
  ['restoration', 'Aluminum wheel restoration']
],
    mattressCount: [['', 'No mattress cleaning'], ['1', '1 mattress'], ['2', '2 mattresses']],
    seatMaterial: [['', 'Select seat material'], ['cloth', 'Fabric'], ['leather', 'Leather'], ['premium', 'Premium leather']],
    seatCount: [['', 'Select seat count'], ...Array.from({ length: 20 }, (_, index) => {
      const count = index + 1;
      return [String(count), `${count} seat${count === 1 ? '' : 's'}`];
    })],
    condition: [['', 'Select condition'], ['light', 'Light dirt / regular clean'], ['normal', 'Normal use / medium dirt'], ['heavy', 'Heavy dirt / deep clean needed']]
  };

  for (let index = 0; index < vehicleCount; index += 1) {
    const values = previousValues[index] || {};
    const panel = document.createElement('section');
    panel.className = 'vehicle-service-panel';
    const title = document.createElement('h3');
    title.textContent = `Vehicle ${index + 1} — Details & Services`;
    panel.appendChild(title);
    const description = document.createElement('p');
    description.className = 'vehicle-service-description';
    description.textContent = `Selections in this section apply only to Vehicle ${index + 1}.`;
    panel.appendChild(description);

    const identityRow = identityRows[index];
    if (identityRow) {
      identityRow.querySelector('h3')?.remove();
      identityRow.classList.add('vehicle-identity-inline');
      panel.appendChild(identityRow);
    }

    const addGroupTitle = (text) => {
      const heading = document.createElement('h4');
      heading.className = 'service-group-title';
      heading.textContent = text;
      panel.appendChild(heading);
      return heading;
    };

    const addSelect = (key, labelText, className) => {
      const label = document.createElement('label');
      label.textContent = labelText;
      if (key === 'size') label.className = 'vehicle-size-label';
      const select = document.createElement('select');
      select.className = className;
      select.id = `${className}${index === 0 ? '' : index + 1}`;
      select.innerHTML = options[key].map(([value, text]) => `<option value="${value}">${text}</option>`).join('');
      select.value = values[key] || '';
      if (values.fullDetail && (key === 'exterior' || key === 'interior')) {
        select.value = '';
        select.disabled = true;
      }
      label.appendChild(select);
      panel.appendChild(label);
      select.addEventListener('change', calculateQuote);
      return { label, select };
    };

    const addNumberInput = (key, labelText, className, defaultValue = '0') => {
      const label = document.createElement('label');
      label.textContent = labelText;
      const input = document.createElement('input');
      input.type = 'number';
      input.className = className;
      input.id = `${className}${index === 0 ? '' : index + 1}`;
      input.min = '0';
      input.step = '1';
      input.value = values[key] || defaultValue;
      label.appendChild(input);
      panel.appendChild(label);
      input.addEventListener('input', calculateQuote);
      return { label, input };
    };

    const addCheckbox = (key, labelText, className) => {
      const label = document.createElement('label');
      label.className = 'checkbox-row';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = className;
      checkbox.id = `${className}${index === 0 ? '' : index + 1}`;
      checkbox.checked = values[key] || false;
      const textNode = document.createTextNode(labelText);
      label.append(checkbox, textNode);
      panel.appendChild(label);
      checkbox.addEventListener('change', calculateQuote);
      return { label, checkbox, textNode };
    };

    addGroupTitle('Vehicle details');
    const vehicleTypeField = addSelect('type', 'Vehicle type', 'vehicle-type');
    const seatsOnlyField = addCheckbox('seatsOnly', 'Seats Only package (no other services)', 'seats-only-package');
    const vehicleSizeField = addSelect('size', 'Vehicle size', 'vehicle-size');
    const trailerOptionField = addCheckbox('hasTrailer', 'Trailer', 'has-trailer');
    trailerOptionField.label.classList.add('hidden', 'trailer-option-label');
    const trailerTypeLabel = document.createElement('label');
    trailerTypeLabel.className = 'hidden trailer-type-label';
    trailerTypeLabel.textContent = 'Trailer type';
    const trailerTypeSelect = document.createElement('select');
    trailerTypeSelect.className = 'trailer-type';
    trailerTypeSelect.innerHTML = '<option value="">Select trailer type</option>' +
      Object.entries(trailerTypeLabels)
        .map(([value, label]) => `<option value="${value}">${label}</option>`).join('');
    trailerTypeSelect.value = values.trailerType || '';
    trailerTypeLabel.appendChild(trailerTypeSelect);
    panel.appendChild(trailerTypeLabel);

    const trailerLengthLabel = document.createElement('label');
    trailerLengthLabel.className = 'hidden trailer-length-label';
    trailerLengthLabel.textContent = 'Trailer length';
    const trailerLengthSelect = document.createElement('select');
    trailerLengthSelect.className = 'trailer-length';
    trailerLengthLabel.appendChild(trailerLengthSelect);
    panel.appendChild(trailerLengthLabel);

    const updateTrailerLengthOptions = () => {
      const selectedLength = values.trailerType === trailerTypeSelect.value
        ? values.trailerLength
        : trailerLengthSelect.value;
      const lengths = trailerLengthOptions;
      trailerLengthSelect.replaceChildren(new Option('Select length', ''));
      lengths.forEach((length) => trailerLengthSelect.add(new Option(`${length} ft`, String(length))));
      trailerLengthSelect.value = lengths.includes(Number(selectedLength)) ? String(selectedLength) : '';
      values.trailerType = trailerTypeSelect.value;
      values.trailerLength = trailerLengthSelect.value;
    };
    updateTrailerLengthOptions();

    const heavyVehiclePricingNote = document.createElement('p');
    heavyVehiclePricingNote.className = 'hidden heavy-vehicle-pricing-note';
    heavyVehiclePricingNote.setAttribute('role', 'status');
    heavyVehiclePricingNote.textContent = 'Starting prices are listed below. Final pricing depends on vehicle condition and selected services.';
    panel.appendChild(heavyVehiclePricingNote);
    const semiTruckCabTitle = addGroupTitle('Semi-truck cab type');
    const semiTruckCabTypeField = addSelect('semiTruckCabType', 'Cab type', 'semi-truck-cab-type');

    trailerLengthSelect.addEventListener('change', () => {
      values.trailerLength = trailerLengthSelect.value;
      updateTrailerServiceOptions();
      calculateQuote();
    });
    const exteriorGroupTitle = addGroupTitle('Exterior services & add-ons');
    const exteriorField = addSelect('exterior', 'Choose an exterior service', 'exterior-service');
    const interiorGroupTitle = addGroupTitle('Interior services & add-ons');
    const interiorField = addSelect('interior', 'Choose an interior service', 'interior-service');

    const fullDetailLabel = document.createElement('label');
    fullDetailLabel.className = 'checkbox-row full-detail-option';
    const fullDetailCheckbox = document.createElement('input');
    fullDetailCheckbox.type = 'checkbox';
    fullDetailCheckbox.className = 'full-detail';
    fullDetailCheckbox.id = `fullDetail${index === 0 ? '' : index + 1}`;
    fullDetailCheckbox.checked = values.fullDetail || false;
    const fullDetailText = document.createTextNode('Full detail package (interior + exterior)');
    fullDetailLabel.append(fullDetailCheckbox, fullDetailText);
    panel.appendChild(fullDetailLabel);
    const semiTruckInteriorTitle = addGroupTitle('Semi-truck cab interior services');
    const semiTruckInteriorField = addSelect(
      'semiTruckInteriorService',
      'Cab interior service',
      'semi-truck-interior-service'
    );
    const semiTruckInteriorInclusions = document.createElement('ul');
    semiTruckInteriorInclusions.className = 'semi-truck-interior-inclusions hidden';
    semiTruckInteriorInclusions.setAttribute('aria-label', 'Full interior detail includes');
    fullSemiTruckCabInteriorInclusions.forEach((inclusion) => {
      const item = document.createElement('li');
      item.textContent = inclusion;
      semiTruckInteriorInclusions.appendChild(item);
    });
    panel.appendChild(semiTruckInteriorInclusions);
    const interiorAddOnGroup = document.createElement('div');
    interiorAddOnGroup.className = 'interior-add-on-group hidden';
    panel.appendChild(interiorAddOnGroup);
    const truckCabExteriorTitle = addGroupTitle('Truck cab exterior services');
    const truckCabExteriorField = addSelect(
      'truckCabExteriorService',
      'Truck cab exterior service',
      'truck-cab-exterior-service'
    );
    const truckCabExteriorOptions = document.createElement('div');
    truckCabExteriorOptions.className = 'truck-cab-exterior-options hidden';
    panel.appendChild(truckCabExteriorOptions);
    const cabTruckWheelPackageOnlyField = addCheckbox(
      'cabTruckWheelPackageOnly',
      'Wheel package only (no cab wash)',
      'cab-truck-wheel-package-only'
    );
    cabTruckWheelPackageOnlyField.label.classList.add('option-flow-box');
    const truckCabExteriorWaxField = addCheckbox(
      'truckCabExteriorWax',
      'Wash + wax',
      'truck-cab-exterior-wax'
    );
    const truckCabExteriorPolishingField = addCheckbox(
      'truckCabExteriorPolishing',
      'Polishing',
      'truck-cab-exterior-polishing'
    );
    const truckCabExteriorCeramicField = addCheckbox(
      'truckCabExteriorCeramic',
      'Ceramic coating',
      'truck-cab-exterior-ceramic'
    );
    truckCabExteriorOptions.append(
      truckCabExteriorWaxField.label,
      truckCabExteriorPolishingField.label,
      truckCabExteriorCeramicField.label
    );
    const truckCabExteriorInclusions = document.createElement('ul');
    truckCabExteriorInclusions.className = 'truck-cab-exterior-inclusions hidden';
    truckCabExteriorInclusions.setAttribute('aria-label', 'Full exterior detail includes');
    fullTruckCabExteriorInclusions.forEach((inclusion) => {
      const item = document.createElement('li');
      item.textContent = inclusion;
      truckCabExteriorInclusions.appendChild(item);
    });
    panel.appendChild(truckCabExteriorInclusions);
    const dayCabExteriorTitle = addGroupTitle('Day cab exterior services');
    const dayCabExteriorField = addSelect(
      'dayCabExteriorService',
      'Day cab exterior service',
      'day-cab-exterior-service'
    );
    dayCabExteriorField.label.classList.add('option-flow-box');
    const dayCabExteriorInclusions = document.createElement('ul');
    dayCabExteriorInclusions.className = 'truck-cab-exterior-inclusions hidden';
    dayCabExteriorInclusions.setAttribute('aria-label', 'Full day cab exterior detail includes');
    fullTruckCabExteriorInclusions.forEach((inclusion) => {
      const item = document.createElement('li');
      item.textContent = inclusion;
      dayCabExteriorInclusions.appendChild(item);
    });
    panel.appendChild(dayCabExteriorInclusions);
    const updateDayCabExteriorPackage = () => {
      dayCabExteriorInclusions.classList.toggle(
        'hidden',
        dayCabExteriorField.select.value !== 'full'
      );
    };
    const sleeperCabExteriorTitle = addGroupTitle('Sleeper cab exterior services');
    const sleeperCabExteriorField = addSelect(
      'sleeperCabExteriorService',
      'Sleeper cab exterior service',
      'sleeper-cab-exterior-service'
    );
    const sleeperCabExteriorInclusions = document.createElement('ul');
    sleeperCabExteriorInclusions.className = 'truck-cab-exterior-inclusions hidden';
    sleeperCabExteriorInclusions.setAttribute('aria-label', 'Full sleeper cab exterior detail includes');
    fullTruckCabExteriorInclusions.forEach((inclusion) => {
      const item = document.createElement('li');
      item.textContent = inclusion;
      sleeperCabExteriorInclusions.appendChild(item);
    });
    panel.appendChild(sleeperCabExteriorInclusions);
    const updateSleeperCabExteriorPackage = () => {
      sleeperCabExteriorInclusions.classList.toggle(
        'hidden',
        sleeperCabExteriorField.select.value !== 'full'
      );
    };
    const semiTruckWheelPackageTitle = addGroupTitle('Semi-truck wheel package');
    const semiTruckWheelPackageOnlyField = addCheckbox(
      'semiTruckWheelPackageOnly',
      'Wheel package only (no cab wash)',
      'semi-truck-wheel-package-only'
    );
    semiTruckWheelPackageOnlyField.label.classList.add('option-flow-box');
    const updateSemiTruckInteriorOptions = () => {
      const rates = semiTruckCabInteriorPricing[semiTruckCabTypeField.select.value];
      semiTruckInteriorInclusions.classList.toggle('hidden', semiTruckInteriorField.select.value !== 'full');
      Array.from(semiTruckInteriorField.select.options).forEach((option) => {
        if (!option.value) return;
        const label = option.value === 'restoration'
          ? 'Intensive restoration'
          : option.value === 'full'
            ? 'Full interior detail'
            : 'Basic interior clean';
        option.textContent = rates ? label : `${label} (select cab type first)`;
      });
      semiTruckInteriorField.select.disabled = !rates;
    };
    semiTruckInteriorField.select.addEventListener('change', () => {
      semiTruckInteriorInclusions.classList.toggle('hidden', semiTruckInteriorField.select.value !== 'full');
      if (updateInteriorAddOnVisibility()) calculateQuote();
    });
    interiorField.select.addEventListener('change', () => {
      if (updateInteriorAddOnVisibility()) calculateQuote();
    });
    fullDetailCheckbox.addEventListener('change', () => {
      const exteriorSelect = panel.querySelector('.exterior-service');
      const interiorSelect = panel.querySelector('.interior-service');
      if (fullDetailCheckbox.checked) {
        if (exteriorSelect) exteriorSelect.value = '';
        if (interiorSelect) interiorSelect.value = '';
      }
      if (exteriorSelect) exteriorSelect.disabled = fullDetailCheckbox.checked;
      if (interiorSelect) interiorSelect.disabled = fullDetailCheckbox.checked;
      updateInteriorAddOnVisibility();
      updateExteriorAddOnVisibility();
      calculateQuote();
    });

    const trailerServiceTitle = addGroupTitle('Trailer cleaning');
    const trailerServiceField = addSelect('trailerService', 'Trailer service', 'trailer-service');
    const trailerWheelServiceTitle = addGroupTitle('Trailer wheel services');
    const trailerWheelPackageOnlyField = addCheckbox(
      'trailerWheelPackageOnly',
      'Trailer wheel package only (no trailer wash)',
      'trailer-wheel-package-only'
    );
    trailerWheelPackageOnlyField.label.classList.add('option-flow-box');
    const trailerWheelCleaningField = addSelect(
      'trailerWheelCleaning',
      'Trailer wheel cleaning',
      'trailer-wheel-cleaning'
    );
    const trailerWheelCountField = addNumberInput(
      'trailerWheelCount',
      'Number of trailer wheels',
      'trailer-wheel-count',
      ''
    );
    trailerWheelCountField.input.min = '1';
    const trailerAluminumWheelPolishingLabel = document.createElement('label');
    trailerAluminumWheelPolishingLabel.className = 'checkbox-row';
    const trailerAluminumWheelPolishingCheckbox = document.createElement('input');
    trailerAluminumWheelPolishingCheckbox.type = 'checkbox';
    trailerAluminumWheelPolishingCheckbox.className = 'trailer-aluminum-wheel-polishing';
    trailerAluminumWheelPolishingCheckbox.checked = values.trailerAluminumWheelPolishing || false;
    trailerAluminumWheelPolishingLabel.append(
      trailerAluminumWheelPolishingCheckbox,
      document.createTextNode('Add trailer aluminum wheel polishing')
    );
    panel.appendChild(trailerAluminumWheelPolishingLabel);
    let updateWheelPackageTopGroupVisibility = () => {};
    const updateTrailerWheelServiceFields = () => {
      const effectiveVehicleType = getEffectiveVehicleType(vehicleTypeField.select.value);
      const hasTrailer = effectiveVehicleType === 'semiTruck' &&
        trailerOptionField.checkbox.checked;
      const hasWheelService = Boolean(
        trailerWheelCleaningField.select.value || trailerAluminumWheelPolishingCheckbox.checked
      );
      const hasTrailerService = Boolean(trailerServiceField.select.value);
      if (hasTrailerService) {
        trailerWheelPackageOnlyField.checkbox.checked = false;
      }
      const canChooseTrailerWheelPackageOnly = hasTrailer && !hasTrailerService;
      if (!canChooseTrailerWheelPackageOnly) {
        trailerWheelPackageOnlyField.checkbox.checked = false;
      }
      const trailerWheelPackageOnly = canChooseTrailerWheelPackageOnly &&
        trailerWheelPackageOnlyField.checkbox.checked;
      trailerWheelServiceTitle.classList.toggle('hidden', !hasTrailer);
      trailerTypeLabel.classList.toggle('hidden', !hasTrailer || trailerWheelPackageOnly);
      trailerLengthLabel.classList.toggle('hidden', !hasTrailer || trailerWheelPackageOnly);
      trailerTypeSelect.required = hasTrailer && !trailerWheelPackageOnly;
      trailerLengthSelect.required = hasTrailer && !trailerWheelPackageOnly;
      trailerWheelPackageOnlyField.label.classList.toggle(
        'hidden',
        !canChooseTrailerWheelPackageOnly
      );
      trailerServiceTitle.classList.toggle('hidden', !hasTrailer || trailerWheelPackageOnly);
      trailerServiceField.label.classList.toggle('hidden', !hasTrailer || trailerWheelPackageOnly);
      trailerServiceField.select.disabled = !hasTrailer || trailerWheelPackageOnly;
      trailerWheelCleaningField.label.classList.toggle('hidden', !hasTrailer);
      trailerAluminumWheelPolishingLabel.classList.toggle('hidden', !hasTrailer);
      trailerWheelCountField.label.classList.toggle('hidden', !hasTrailer || !hasWheelService);
      if (!hasTrailer) {
        trailerWheelPackageOnlyField.checkbox.checked = false;
        trailerWheelCleaningField.select.value = '';
        trailerWheelCountField.input.value = '';
        trailerAluminumWheelPolishingCheckbox.checked = false;
      } else if (!hasWheelService) {
        trailerWheelCountField.input.value = '';
      }
      if (trailerWheelPackageOnly) {
        trailerServiceField.select.value = '';
        trailerTypeSelect.value = '';
        trailerLengthSelect.value = '';
        values.trailerType = '';
        values.trailerLength = '';
      }
      updateWheelPackageTopGroupVisibility();
    };
    trailerWheelCleaningField.select.addEventListener('change', () => {
      updateTrailerWheelServiceFields();
    });
    trailerAluminumWheelPolishingCheckbox.addEventListener('change', () => {
      updateTrailerWheelServiceFields();
      calculateQuote();
    });
    trailerWheelPackageOnlyField.checkbox.addEventListener('change', () => {
      updateTrailerWheelServiceFields();
      calculateQuote();
    });
    const updateTrailerServiceOptions = () => {
      Array.from(trailerServiceField.select.options).forEach((option) => {
        if (!option.value) return;
        const price = getTrailerServicePrice(option.value, trailerLengthSelect.value);
        const label = option.value.charAt(0).toUpperCase() + option.value.slice(1);
        option.textContent = price ? label : `${label} (select trailer length first)`;
      });
    };
    updateTrailerServiceOptions();

    const seatGroupTitle = addGroupTitle('Seat cleaning');
    const seatMaterialField = addSelect('seatMaterial', 'Seat type', 'seat-material');
    const seatCountField = addSelect('seatCount', 'Number of seats to clean', 'seat-count');

    const exteriorAddOnGroup = document.createElement('div');
    exteriorAddOnGroup.className = 'exterior-add-on-group hidden';
    panel.appendChild(exteriorAddOnGroup);
    const exteriorAddOnTitle = addGroupTitle('Exterior add-ons');
    const waxCoatingField = addSelect(
      'waxCoatingDuration',
      'Wax coating duration',
      'wax-coating-duration'
    );
    const wheelServiceTitle = addGroupTitle('Wheel services');
    const wheelCleaningField = addSelect('wheelCleaning', 'Wheel cleaning', 'wheel-cleaning');
    const wheelCountField = addNumberInput('wheelCount', 'Number of wheels for selected services', 'wheel-count', '');
    wheelCountField.input.min = '1';
    const engineCleaningField = addCheckbox(
      'engineCleaning',
      'Engine cleaning',
      'engine-cleaning'
    );
    const aluminumWheelPolishingLabel = document.createElement('label');
    aluminumWheelPolishingLabel.className = 'checkbox-row';
    const aluminumWheelPolishingCheckbox = document.createElement('input');
    aluminumWheelPolishingCheckbox.type = 'checkbox';
    aluminumWheelPolishingCheckbox.className = 'aluminum-wheel-polishing';
    aluminumWheelPolishingCheckbox.checked = values.aluminumWheelPolishing || false;
    aluminumWheelPolishingLabel.append(
      aluminumWheelPolishingCheckbox,
      document.createTextNode('Add aluminum wheel polishing')
    );
    panel.appendChild(aluminumWheelPolishingLabel);
    const cabExteriorAddOnTitle = addGroupTitle('Cab exterior add-ons');
    const cabExteriorPolishingField = addCheckbox(
      'cabExteriorPolishing',
      'Polishing',
      'cab-exterior-polishing'
    );
    const cabExteriorCeramicField = addCheckbox(
      'cabExteriorCeramic',
      'Ceramic coating',
      'cab-exterior-ceramic'
    );
    exteriorAddOnGroup.append(
      exteriorAddOnTitle,
      engineCleaningField.label,
      waxCoatingField.label,
      wheelServiceTitle,
      wheelCleaningField.label,
      wheelCountField.label,
      aluminumWheelPolishingLabel,
      cabExteriorAddOnTitle,
      cabExteriorPolishingField.label,
      cabExteriorCeramicField.label
    );
    updateTrailerWheelServiceFields();
    const updateWheelServiceFields = () => {
      const needsWheelCount = Boolean(wheelCleaningField.select.value) ||
        aluminumWheelPolishingCheckbox.checked;
      if (!needsWheelCount) wheelCountField.input.value = '';
      wheelCountField.label.classList.toggle('hidden', !needsWheelCount);
      const vehicleType = vehicleTypeField.select.value;
      const cabType = getEffectiveCabType(
        vehicleType,
        semiTruckCabTypeField.select.value
      );
      if (cabType === 'dayCab' || cabType === 'sleeperCab') {
        wheelServiceTitle.textContent = semiTruckWheelPackageOnlyField.checkbox.checked
          ? 'Wheel package only'
          : cabType === 'dayCab'
            ? 'Day cab wheel service'
            : 'Sleeper cab wheel service';
      } else if (vehicleType === 'cabTruck') {
        wheelServiceTitle.textContent = cabTruckWheelPackageOnlyField.checkbox.checked
          ? 'Wheel package only'
          : 'Cab truck wheel service';
      } else {
        wheelServiceTitle.textContent = 'Wheel services';
      }
    };
    const updateTruckCabExteriorPackage = () => {
      const fullExteriorSelected = truckCabExteriorField.select.value === 'full';
      truckCabExteriorInclusions.classList.toggle('hidden', !fullExteriorSelected);
      const basicWheelOption = wheelCleaningField.select.querySelector('option[value="basic"]');
      if (basicWheelOption) {
        basicWheelOption.textContent = fullExteriorSelected
          ? 'Basic (included with Full exterior detail)'
          : 'Basic';
      }
      updateWheelServiceFields();
    };
    wheelCleaningField.select.addEventListener('change', updateWheelServiceFields);
    waxCoatingField.select.addEventListener('change', calculateQuote);
    aluminumWheelPolishingCheckbox.addEventListener('change', () => {
      updateWheelServiceFields();
      updateTruckCabExteriorPackage();
      calculateQuote();
    });
    updateWheelServiceFields();

    const conditionTitle = addGroupTitle('Vehicle condition');
    const conditionField = addSelect('condition', 'Condition', 'condition');
    const carpetCleaningField = addCheckbox(
      'carpetCleaning',
      'Carpet cleaning',
      'carpet-cleaning'
    );
    const roofCleaningField = addCheckbox(
      'roofCleaning',
      'Car roof cleaning',
      'roof-cleaning'
    );
    const seatbeltCleaningField = addCheckbox(
      'seatbeltCleaning',
      'Car seatbelt cleaning',
      'seatbelt-cleaning'
    );

    const extraServiceFields = {};
    [['petHair', 'Pet hair / heavy debris', 'pet-hair'], ['odor', 'Odor removal / smoke smell', 'odor']].forEach(([key, text, className]) => {
      extraServiceFields[key] = addCheckbox(key, text, className);
    });

    const truckAddOnTitle = addGroupTitle('Interior add-ons');
    const tvCountField = addNumberInput('tvCount', 'Number of TV screens to clean', 'tv-count');
    const microwaveCountField = addNumberInput('microwaveCount', 'Number of microwaves to clean', 'microwave-count');
    const mattressCountField = addSelect('mattressCount', 'Mattress cleaning', 'mattress-count');
    const sleeperCabAddOnTitle = addGroupTitle('Sleeper cab interior add-ons');
    const sleeperRefrigeratorField = addCheckbox(
      'sleeperRefrigerator',
      'Refrigerator cleaning',
      'sleeper-refrigerator'
    );
    const sleeperBedMattressField = addSelect(
      'sleeperBedMattressCount',
      'Bed and mattress cleaning',
      'sleeper-bed-mattress-count'
    );
    const closetCountField = addSelect(
      'closetCount',
      'Number of closets to clean',
      'closet-count'
    );
    const sleeperCarpetsAndFlooringField = addCheckbox(
      'sleeperCarpetsAndFlooring',
      'Extra carpets and flooring cleaning',
      'sleeper-carpets-flooring'
    );
    const sleeperAdditionalWaxField = addCheckbox(
      'sleeperAdditionalWax',
      'Additional wax application',
      'sleeper-additional-wax'
    );
    const dayCabAddOnTitle = addGroupTitle('Day cab interior add-ons');
    const dayCabAdditionalWaxField = addCheckbox(
      'dayCabAdditionalWax',
      'Additional wax application',
      'day-cab-additional-wax'
    );
    interiorAddOnGroup.append(
      dayCabAddOnTitle,
      dayCabAdditionalWaxField.label,
      sleeperCabAddOnTitle,
      tvCountField.label,
      microwaveCountField.label,
      sleeperRefrigeratorField.label,
      sleeperBedMattressField.label,
      closetCountField.label,
      sleeperCarpetsAndFlooringField.label,
      sleeperAdditionalWaxField.label,
      seatGroupTitle,
      seatMaterialField.label,
      seatCountField.label,
      extraServiceFields.petHair.label,
      extraServiceFields.odor.label,
      carpetCleaningField.label,
      roofCleaningField.label,
      seatbeltCleaningField.label
    );

    seatsOnlyField.checkbox.addEventListener('change', () => {
      updateInteriorAddOnVisibility();
      updateExteriorAddOnVisibility();
      calculateQuote();
    });

    const updateInteriorAddOnVisibility = () => {
      const vehicleType = vehicleTypeField.select.value;
      const effectiveVehicleType = getEffectiveVehicleType(vehicleType);
      const effectiveCabType = getEffectiveCabType(
        vehicleType,
        semiTruckCabTypeField.select.value
      );
      const isSleeperCab = effectiveVehicleType === 'semiTruck' &&
        effectiveCabType === 'sleeperCab';
      const canCleanClosets = vehicleType === 'cabTruck' || isSleeperCab;
      const seatsOnly = seatsOnlyField.checkbox.checked;
      const hasInteriorService = effectiveVehicleType === 'semiTruck'
        ? Boolean(semiTruckInteriorField.select.value)
        : Boolean(interiorField.select.value || fullDetailCheckbox.checked);
      closetCountField.label.classList.toggle('hidden', !hasInteriorService || !canCleanClosets);
      const hasAddOnSelection = Number(tvCountField.input.value) > 0 ||
        Number(microwaveCountField.input.value) > 0 ||
        Boolean(mattressCountField.select.value) ||
        Boolean(seatMaterialField.select.value || seatCountField.select.value) ||
        carpetCleaningField.checkbox.checked ||
        roofCleaningField.checkbox.checked ||
        seatbeltCleaningField.checkbox.checked ||
        extraServiceFields.petHair.checkbox.checked ||
        extraServiceFields.odor.checkbox.checked ||
        sleeperRefrigeratorField.checkbox.checked ||
        Boolean(sleeperBedMattressField.select.value) ||
        Boolean(closetCountField.select.value) ||
        sleeperCarpetsAndFlooringField.checkbox.checked ||
        sleeperAdditionalWaxField.checkbox.checked ||
        dayCabAdditionalWaxField.checkbox.checked;
      if (!canCleanClosets) closetCountField.select.value = '';
      if (!hasInteriorService && !seatsOnly) {
        tvCountField.input.value = '0';
        microwaveCountField.input.value = '0';
        mattressCountField.select.value = '';
        seatMaterialField.select.value = '';
        seatCountField.select.value = '';
        carpetCleaningField.checkbox.checked = false;
        roofCleaningField.checkbox.checked = false;
        seatbeltCleaningField.checkbox.checked = false;
        extraServiceFields.petHair.checkbox.checked = false;
        extraServiceFields.odor.checkbox.checked = false;
        sleeperRefrigeratorField.checkbox.checked = false;
        sleeperBedMattressField.select.value = '';
        closetCountField.select.value = '';
        sleeperCarpetsAndFlooringField.checkbox.checked = false;
        sleeperAdditionalWaxField.checkbox.checked = false;
        dayCabAdditionalWaxField.checkbox.checked = false;
      }
      if (seatsOnly) {
        tvCountField.input.value = '0';
        microwaveCountField.input.value = '0';
        mattressCountField.select.value = '';
        carpetCleaningField.checkbox.checked = false;
        roofCleaningField.checkbox.checked = false;
        seatbeltCleaningField.checkbox.checked = false;
        extraServiceFields.petHair.checkbox.checked = false;
        extraServiceFields.odor.checkbox.checked = false;
        sleeperRefrigeratorField.checkbox.checked = false;
        sleeperBedMattressField.select.value = '';
        closetCountField.select.value = '';
        sleeperCarpetsAndFlooringField.checkbox.checked = false;
        sleeperAdditionalWaxField.checkbox.checked = false;
        dayCabAdditionalWaxField.checkbox.checked = false;
      }
      interiorAddOnGroup.classList.toggle('hidden', !hasInteriorService && !seatsOnly);
      seatGroupTitle.classList.toggle('hidden', !hasInteriorService && !seatsOnly);
      seatMaterialField.label.classList.toggle('hidden', !hasInteriorService && !seatsOnly);
      seatCountField.label.classList.toggle('hidden', !hasInteriorService && !seatsOnly);
      return !hasInteriorService && !seatsOnly && hasAddOnSelection;
    };

    const updateExteriorAddOnVisibility = () => {
      const seatsOnly = seatsOnlyField.checkbox.checked;
      interiorServiceCategory.classList.toggle('hidden', false);
      exteriorServiceCategory.classList.toggle('hidden', seatsOnly);
      if (seatsOnly) {
        exteriorField.select.value = '';
        interiorField.select.value = '';
        fullDetailCheckbox.checked = false;
        truckCabExteriorField.select.value = '';
        dayCabExteriorField.select.value = '';
        sleeperCabExteriorField.select.value = '';
        trailerServiceField.select.value = '';
        wheelCleaningField.select.value = '';
        wheelCountField.input.value = '';
        aluminumWheelPolishingCheckbox.checked = false;
        waxCoatingField.select.value = '';
        engineCleaningField.checkbox.checked = false;
      }
      const type = vehicleTypeField.select.value;
      const effectiveType = getEffectiveVehicleType(type);
      const isSemiTruck = effectiveType === 'semiTruck';
      const isCabTruck = type === 'cabTruck';
      const isDirectCabType = type === 'dayCab' || type === 'sleeperCab';
      let hasExteriorService = fullDetailCheckbox.checked;
      if (isSemiTruck) {
        hasExteriorService = hasExteriorService || Boolean(
          dayCabExteriorField.select.value ||
          sleeperCabExteriorField.select.value ||
          trailerServiceField.select.value
        );
      } else if (type === 'cabTruck') {
        hasExteriorService = hasExteriorService || Boolean(truckCabExteriorField.select.value) ||
          Boolean(trailerServiceField.select.value) ||
          truckCabExteriorWaxField.checkbox.checked ||
          truckCabExteriorPolishingField.checkbox.checked ||
          truckCabExteriorCeramicField.checkbox.checked;
      } else {
        hasExteriorService = hasExteriorService || Boolean(exteriorField.select.value);
      }

      const hasSemiTruckCabExteriorService = Boolean(
        dayCabExteriorField.select.value || sleeperCabExteriorField.select.value
      );
      trailerOptionField.label.classList.toggle(
        'hidden',
        isDirectCabType && !hasSemiTruckCabExteriorService
      );
      if (hasSemiTruckCabExteriorService) {
        semiTruckWheelPackageOnlyField.checkbox.checked = false;
      }
      const canChooseWheelPackageOnly = isSemiTruck &&
        ['dayCab', 'sleeperCab'].includes(semiTruckCabTypeField.select.value);
      if (!canChooseWheelPackageOnly || hasSemiTruckCabExteriorService) {
        semiTruckWheelPackageOnlyField.checkbox.checked = false;
      }
      const wheelPackageOnly = canChooseWheelPackageOnly &&
        semiTruckWheelPackageOnlyField.checkbox.checked &&
        !hasExteriorService;
      const hasCabTruckExteriorService = Boolean(
        truckCabExteriorField.select.value ||
        truckCabExteriorWaxField.checkbox.checked ||
        truckCabExteriorPolishingField.checkbox.checked ||
        truckCabExteriorCeramicField.checkbox.checked
      );
      if (hasCabTruckExteriorService) {
        cabTruckWheelPackageOnlyField.checkbox.checked = false;
      }
      const cabTruckWheelPackageOnly = isCabTruck &&
        cabTruckWheelPackageOnlyField.checkbox.checked &&
        !hasCabTruckExteriorService;
      if (cabTruckWheelPackageOnly) {
        truckCabExteriorField.select.value = '';
        truckCabExteriorWaxField.checkbox.checked = false;
        truckCabExteriorPolishingField.checkbox.checked = false;
        truckCabExteriorCeramicField.checkbox.checked = false;
      }

      const hasExteriorAddOnSelection = Boolean(
        waxCoatingField.select.value ||
        wheelCleaningField.select.value ||
        wheelCountField.input.value ||
        semiTruckWheelPackageOnlyField.checkbox.checked ||
        cabTruckWheelPackageOnlyField.checkbox.checked ||
        engineCleaningField.checkbox.checked ||
        aluminumWheelPolishingCheckbox.checked ||
        cabExteriorPolishingField.checkbox.checked ||
        cabExteriorCeramicField.checkbox.checked
      );
      if (!hasExteriorService && !wheelPackageOnly && !cabTruckWheelPackageOnly) {
        waxCoatingField.select.value = '';
        wheelCleaningField.select.value = '';
        wheelCountField.input.value = '';
        semiTruckWheelPackageOnlyField.checkbox.checked = false;
        cabTruckWheelPackageOnlyField.checkbox.checked = false;
        engineCleaningField.checkbox.checked = false;
        aluminumWheelPolishingCheckbox.checked = false;
        cabExteriorPolishingField.checkbox.checked = false;
        cabExteriorCeramicField.checkbox.checked = false;
      }
      const isHeavyVehicle = heavyVehicleTypes.has(type);
      if (isHeavyVehicle) waxCoatingField.select.value = '';
      const isDayCab = isSemiTruck && semiTruckCabTypeField.select.value === 'dayCab';
      const isSleeperCab = isSemiTruck && semiTruckCabTypeField.select.value === 'sleeperCab';
      const showCabExteriorAddOns = isDirectCabType && hasExteriorService;
      cabExteriorAddOnTitle.classList.toggle('hidden', !showCabExteriorAddOns);
      cabExteriorPolishingField.label.classList.toggle('hidden', !showCabExteriorAddOns);
      cabExteriorCeramicField.label.classList.toggle('hidden', !showCabExteriorAddOns);
      truckCabExteriorTitle.classList.toggle('hidden', !isCabTruck || cabTruckWheelPackageOnly);
      truckCabExteriorField.label.classList.toggle('hidden', !isCabTruck || cabTruckWheelPackageOnly);
      truckCabExteriorOptions.classList.toggle('hidden', !isCabTruck || cabTruckWheelPackageOnly);
      truckCabExteriorField.select.disabled = !isCabTruck || cabTruckWheelPackageOnly;
      dayCabExteriorTitle.classList.toggle('hidden', !isDayCab || wheelPackageOnly);
      dayCabExteriorField.label.classList.toggle('hidden', !isDayCab || wheelPackageOnly);
      dayCabExteriorField.select.disabled = !isDayCab || wheelPackageOnly;
      sleeperCabExteriorTitle.classList.toggle('hidden', !isSleeperCab || wheelPackageOnly);
      sleeperCabExteriorField.label.classList.toggle('hidden', !isSleeperCab || wheelPackageOnly);
      sleeperCabExteriorField.select.disabled = !isSleeperCab || wheelPackageOnly;
      exteriorAddOnTitle.classList.toggle('hidden', wheelPackageOnly || cabTruckWheelPackageOnly);
      engineCleaningField.label.classList.toggle('hidden', wheelPackageOnly || cabTruckWheelPackageOnly);
      waxCoatingField.label.classList.toggle('hidden',
        !hasExteriorService || isHeavyVehicle || wheelPackageOnly || cabTruckWheelPackageOnly
      );
      semiTruckWheelPackageTitle.classList.toggle('hidden', !canChooseWheelPackageOnly ||
        hasSemiTruckCabExteriorService);
      semiTruckWheelPackageOnlyField.label.classList.toggle(
        'hidden',
        !canChooseWheelPackageOnly || hasSemiTruckCabExteriorService
      );
      cabTruckWheelPackageOnlyField.label.classList.toggle(
        'hidden',
        !isCabTruck || hasCabTruckExteriorService
      );
      updateWheelServiceFields();
      exteriorAddOnGroup.classList.toggle(
        'hidden',
        !hasExteriorService && !wheelPackageOnly && !cabTruckWheelPackageOnly
      );
      return !hasExteriorService && !wheelPackageOnly && !cabTruckWheelPackageOnly &&
        hasExteriorAddOnSelection;
    };

    exteriorField.select.addEventListener('change', () => {
      if (updateExteriorAddOnVisibility()) calculateQuote();
    });
    truckCabExteriorField.select.addEventListener('change', () => {
      updateTruckCabExteriorPackage();
      if (updateExteriorAddOnVisibility()) calculateQuote();
    });
    [
      truckCabExteriorWaxField.checkbox,
      truckCabExteriorPolishingField.checkbox,
      truckCabExteriorCeramicField.checkbox
    ].forEach((checkbox) => {
      checkbox.addEventListener('change', () => {
        if (updateExteriorAddOnVisibility()) calculateQuote();
      });
    });
    sleeperCabExteriorField.select.addEventListener('change', () => {
      updateSleeperCabExteriorPackage();
      updateExteriorAddOnVisibility();
      calculateQuote();
    });
    trailerServiceField.select.addEventListener('change', () => {
      updateTrailerWheelServiceFields();
      if (updateExteriorAddOnVisibility()) calculateQuote();
    });
    dayCabExteriorField.select.addEventListener('change', () => {
      updateDayCabExteriorPackage();
      updateExteriorAddOnVisibility();
      calculateQuote();
    });
    semiTruckWheelPackageOnlyField.checkbox.addEventListener('change', () => {
      updateExteriorAddOnVisibility();
      calculateQuote();
    });
    cabTruckWheelPackageOnlyField.checkbox.addEventListener('change', () => {
      updateExteriorAddOnVisibility();
      calculateQuote();
    });

    const updateHeavyVehicleFields = () => {
      const type = vehicleTypeField.select.value;
      const effectiveType = getEffectiveVehicleType(type);
      const effectiveCabType = getEffectiveCabType(type, semiTruckCabTypeField.select.value);
      const isHeavyVehicle = heavyVehicleTypes.has(effectiveType);
      const isCabTruck = type === 'cabTruck';
      const isTruckCab = effectiveType === 'semiTruck' || type === 'cabTruck';
      const isSemiTruck = effectiveType === 'semiTruck';
      const isDayCab = isSemiTruck && effectiveCabType === 'dayCab';
      const isSleeperCab = isSemiTruck && effectiveCabType === 'sleeperCab';
      const isDirectCabType = type === 'dayCab' || type === 'sleeperCab';
      const showDayCabExterior = isDayCab;
      const showSleeperCabExterior = isSleeperCab;
      const hasTrailer = isTruckCab && trailerOptionField.checkbox.checked;
      Array.from(wheelCleaningField.select.options).forEach((option) => {
        if (option.value === 'polishing' || option.value === 'ceramic') {
          option.hidden = !isDirectCabType;
        }
      });
      if (!isDirectCabType &&
        (wheelCleaningField.select.value === 'polishing' ||
          wheelCleaningField.select.value === 'ceramic')) {
        wheelCleaningField.select.value = '';
      }
      cabOptionsGroup.classList.toggle('hidden', !isDirectCabType);
      interiorServiceCategory.classList.toggle('hidden', isDirectCabType);
      exteriorServiceCategory.classList.toggle('hidden', isDirectCabType);
      cabOptionsTitle.textContent = isDayCab
        ? 'Day cab options'
        : isSleeperCab
          ? 'Sleeper cab options'
          : 'Cab options';
      cabExteriorAddOnTitle.classList.toggle('hidden', !isDirectCabType);
      cabExteriorPolishingField.label.classList.toggle('hidden', !isDirectCabType);
      cabExteriorCeramicField.label.classList.toggle('hidden', !isDirectCabType);
      if (isDirectCabType) {
        cabInteriorPackageBox.append(
          interiorAddOnGroup
        );
        cabExteriorPackageBox.append(
          exteriorAddOnGroup,
          trailerOptionField.label,
          trailerTypeLabel,
          trailerLengthLabel,
          trailerServiceTitle,
          trailerServiceField.label,
          trailerWheelServiceTitle,
          trailerWheelCleaningField.label,
          trailerWheelCountField.label,
          trailerAluminumWheelPolishingLabel
        );
      } else {
        interiorServiceCategory.append(interiorAddOnGroup);
        exteriorServiceCategory.append(
          trailerOptionField.label,
          trailerTypeLabel,
          trailerLengthLabel,
          trailerServiceTitle,
          trailerServiceField.label,
          trailerWheelServiceTitle,
          trailerWheelCleaningField.label,
          trailerWheelCountField.label,
          trailerAluminumWheelPolishingLabel,
          exteriorAddOnGroup
        );
      }
      if (!isTruckCab && trailerOptionField.checkbox.checked) {
        trailerOptionField.checkbox.checked = false;
      }
      if (!hasTrailer) {
        trailerTypeSelect.value = '';
        trailerLengthSelect.value = '';
        trailerServiceField.select.value = '';
        values.trailerType = '';
        values.trailerLength = '';
      }
      const interiorOption = interiorField.select.querySelector('option[value="interior"]');
      vehicleSizeField.label.classList.toggle('hidden', isHeavyVehicle);
      vehicleSizeField.select.disabled = isHeavyVehicle;
      trailerOptionField.label.classList.toggle('hidden', !isTruckCab);
      if (isDirectCabType) {
        trailerOptionField.label.classList.add('hidden');
      }
      cabTruckWheelPackageOnlyField.checkbox.disabled = !isCabTruck;
      if (!isCabTruck) cabTruckWheelPackageOnlyField.checkbox.checked = false;
      semiTruckCabTitle.classList.add('hidden');
      semiTruckCabTypeField.label.classList.add('hidden');
      semiTruckCabTypeField.select.disabled = true;
      if (isDirectCabType) {
        semiTruckCabTypeField.select.value = type;
      }
      semiTruckInteriorTitle.classList.toggle('hidden', !isSemiTruck);
      semiTruckInteriorField.label.classList.toggle('hidden', !isSemiTruck);
      if (!isSemiTruck) {
        semiTruckCabTypeField.select.value = '';
        semiTruckInteriorField.select.value = '';
      }
      dayCabExteriorTitle.classList.toggle('hidden', !showDayCabExterior);
      dayCabExteriorField.label.classList.toggle('hidden', !showDayCabExterior);
      dayCabExteriorField.select.disabled = !showDayCabExterior;
      if (!showDayCabExterior) dayCabExteriorField.select.value = '';
      updateDayCabExteriorPackage();
      trailerTypeLabel.classList.toggle('hidden', !hasTrailer);
      trailerLengthLabel.classList.toggle('hidden', !hasTrailer);
      trailerTypeSelect.required = hasTrailer;
      trailerLengthSelect.required = hasTrailer;
      heavyVehiclePricingNote.classList.toggle('hidden', !isHeavyVehicle);
      exteriorField.label.classList.toggle('hidden', isTruckCab);
      truckCabExteriorTitle.classList.toggle('hidden', !isCabTruck);
      truckCabExteriorField.label.classList.toggle('hidden', !isCabTruck);
      truckCabExteriorOptions.classList.toggle('hidden', !isCabTruck);
      truckCabExteriorField.select.disabled = !isCabTruck;
      if (!isCabTruck) {
        truckCabExteriorField.select.value = '';
        truckCabExteriorWaxField.checkbox.checked = false;
        truckCabExteriorPolishingField.checkbox.checked = false;
        truckCabExteriorCeramicField.checkbox.checked = false;
      }
      sleeperCabExteriorTitle.classList.toggle('hidden', !showSleeperCabExterior);
      sleeperCabExteriorField.label.classList.toggle('hidden', !showSleeperCabExterior);
      sleeperCabExteriorField.select.disabled = !showSleeperCabExterior;
      if (!showSleeperCabExterior) sleeperCabExteriorField.select.value = '';
      if (isTruckCab) exteriorField.select.value = '';
      interiorField.label.classList.toggle('hidden', isSemiTruck);
      fullDetailLabel.classList.toggle('hidden', isSemiTruck);
      trailerServiceTitle.classList.toggle('hidden', !hasTrailer);
      trailerServiceField.label.classList.toggle('hidden', !hasTrailer);
      if (isSemiTruck) {
        exteriorField.select.value = '';
        interiorField.select.value = '';
        fullDetailCheckbox.checked = false;
        exteriorField.select.disabled = true;
        interiorField.select.disabled = true;
      } else {
        exteriorField.select.disabled = fullDetailCheckbox.checked;
        interiorField.select.disabled = fullDetailCheckbox.checked;
      }
      truckAddOnTitle.classList.toggle('hidden', isDirectCabType);
      [tvCountField.label, microwaveCountField.label]
        .forEach((label) => label.classList.toggle('hidden', !isSleeperCab));
      mattressCountField.label.classList.add('hidden');
      mattressCountField.select.value = '';
      microwaveCountField.label.firstChild.textContent = 'Number of microwaves to clean';
      sleeperCabAddOnTitle.classList.toggle('hidden', !isSleeperCab);
      dayCabAddOnTitle.classList.toggle('hidden', !isDayCab);
      dayCabAdditionalWaxField.label.classList.toggle('hidden', !isDayCab);
      [
        sleeperRefrigeratorField.label,
        sleeperBedMattressField.label,
        sleeperCarpetsAndFlooringField.label,
        sleeperAdditionalWaxField.label
      ].forEach((label) => label.classList.toggle('hidden', !isSleeperCab));
      if (!isSleeperCab) {
        sleeperRefrigeratorField.checkbox.checked = false;
        sleeperBedMattressField.select.value = '';
        sleeperCarpetsAndFlooringField.checkbox.checked = false;
        sleeperAdditionalWaxField.checkbox.checked = false;
      }
      if (!isDayCab) dayCabAdditionalWaxField.checkbox.checked = false;
      const needsDeepSeatDetailing = isDayCab || isSleeperCab;
      seatGroupTitle.textContent = needsDeepSeatDetailing ? 'Deep seat detailing' : 'Seat cleaning';
      seatMaterialField.label.firstChild.textContent = needsDeepSeatDetailing
        ? 'Seat material for deep detailing'
        : 'Seat type';
      seatCountField.label.firstChild.textContent = needsDeepSeatDetailing
        ? 'Number of seats for deep detailing'
        : 'Number of seats to clean';
      extraServiceFields.petHair.textNode.textContent = isSleeperCab
        ? 'Sleeper cab pet hair / heavy debris'
        : isDayCab
          ? 'Day cab pet hair / heavy debris'
          : 'Pet hair / heavy debris';
      extraServiceFields.odor.textNode.textContent = isSleeperCab
        ? 'Sleeper cab odor treatment'
        : isDayCab
          ? 'Day cab odor treatment'
          : 'Odor removal / smoke smell';
      if (interiorOption) {
        interiorOption.textContent = 'Interior detail';
      }
      interiorField.label.firstChild.textContent = 'Choose an interior service';
      fullDetailText.textContent = isTruckCab
          ? 'Full cab detail'
          : 'Full detail package (interior + exterior)';
      updateTrailerServiceOptions();
      updateSemiTruckInteriorOptions();
      updateTruckCabExteriorPackage();
      updateSleeperCabExteriorPackage();
      updateInteriorAddOnVisibility();
      updateExteriorAddOnVisibility();
      updateTrailerWheelServiceFields();
      updateWheelPackageTopGroupVisibility();
    };
    vehicleTypeField.select.addEventListener('change', () => {
      updateHeavyVehicleFields();
      calculateQuote();
    });
    trailerOptionField.checkbox.addEventListener('change', () => {
      updateHeavyVehicleFields();
      calculateQuote();
    });
    semiTruckCabTypeField.select.addEventListener('change', () => {
      updateHeavyVehicleFields();
      calculateQuote();
    });
    mattressCountField.select.addEventListener('change', calculateQuote);
    trailerTypeSelect.addEventListener('change', () => {
      values.trailerType = trailerTypeSelect.value;
      values.trailerLength = '';
      updateTrailerLengthOptions();
      updateTrailerServiceOptions();
      updateHeavyVehicleFields();
      calculateQuote();
    });

    const interiorServiceCategory = document.createElement('section');
    interiorServiceCategory.className = 'vehicle-service-category interior-service-category';
    interiorServiceCategory.setAttribute('aria-label', 'Interior services and add-ons');
    interiorServiceCategory.append(
      interiorGroupTitle,
      interiorField.label
    );

    const exteriorServiceCategory = document.createElement('section');
    exteriorServiceCategory.className = 'vehicle-service-category exterior-service-category';
    exteriorServiceCategory.setAttribute('aria-label', 'Exterior services and add-ons');
    exteriorServiceCategory.append(
      exteriorGroupTitle,
      exteriorField.label
    );

    const wheelPackageTopGroup = document.createElement('div');
    wheelPackageTopGroup.className = 'wheel-package-top-group hidden';
    wheelPackageTopGroup.append(
      semiTruckWheelPackageOnlyField.label,
      trailerWheelPackageOnlyField.label
    );
    vehicleTypeField.label.insertAdjacentElement('afterend', wheelPackageTopGroup);
    updateWheelPackageTopGroupVisibility = () => {
      const hasVisibleWheelPackage =
        !semiTruckWheelPackageOnlyField.label.classList.contains('hidden') ||
        !trailerWheelPackageOnlyField.label.classList.contains('hidden');
      wheelPackageTopGroup.classList.toggle('hidden', !hasVisibleWheelPackage);
    };

    const cabOptionsGroup = document.createElement('section');
    cabOptionsGroup.className = 'vehicle-service-category cab-options-group hidden';
    cabOptionsGroup.setAttribute('aria-label', 'Selected cab options');
    const cabOptionsTitle = document.createElement('h4');
    cabOptionsTitle.className = 'service-group-title';
    const cabInteriorPackageBox = document.createElement('div');
    cabInteriorPackageBox.className = 'cab-package-box cab-interior-package-box';
    const cabExteriorPackageBox = document.createElement('div');
    cabExteriorPackageBox.className = 'cab-package-box cab-exterior-package-box';
    cabInteriorPackageBox.append(
      semiTruckInteriorTitle,
      semiTruckInteriorField.label,
      semiTruckInteriorInclusions,
      interiorAddOnGroup
    );
    cabExteriorPackageBox.append(
      dayCabExteriorTitle,
      dayCabExteriorField.label,
      dayCabExteriorInclusions,
      sleeperCabExteriorTitle,
      sleeperCabExteriorField.label,
      sleeperCabExteriorInclusions,
      trailerOptionField.label,
      trailerTypeLabel,
      trailerLengthLabel,
      trailerServiceTitle,
      trailerServiceField.label,
      trailerWheelServiceTitle,
      trailerWheelCleaningField.label,
      trailerWheelCountField.label,
      trailerAluminumWheelPolishingLabel,
      exteriorAddOnGroup
    );
    cabOptionsGroup.append(
      cabOptionsTitle,
      cabInteriorPackageBox,
      cabExteriorPackageBox
    );

    const vehicleConditionGroup = document.createElement('div');
    vehicleConditionGroup.className = 'vehicle-condition-group';
    vehicleConditionGroup.append(conditionTitle, conditionField.label);
    panel.append(
      interiorServiceCategory,
      exteriorServiceCategory,
      cabOptionsGroup,
      vehicleConditionGroup
    );
    updateHeavyVehicleFields();
    container.appendChild(panel);
  }
}

function populateVehicleModels() {
  const makeSelect = document.getElementById('vehicleMake');
  const modelSelect = document.getElementById('vehicleModel');
  if (!makeSelect || !modelSelect) return;
  const selectedMake = makeSelect.value || 'Other';
  const models = vehicleModelsByMake[selectedMake] || ['Other'];
  const previousValue = modelSelect.dataset.previousValue || '';

  modelSelect.innerHTML = '<option value="">Select model</option>' +
    models.map((model) => `<option value="${model}">${model}</option>`).join('');

  if (!models.includes(previousValue)) {
    modelSelect.value = '';
  } else {
    modelSelect.value = previousValue;
  }

  modelSelect.dataset.previousValue = modelSelect.value;
  updateCustomModelField();
}

function updateCustomModelField() {
  const modelSelect = document.getElementById('vehicleModel');
  const customModelWrapper = document.getElementById('customModelWrapper');
  if (!modelSelect || !customModelWrapper) return;
  const showCustom = modelSelect.value === 'Other';

  customModelWrapper.classList.toggle('hidden', !showCustom);

  if (!showCustom) {
    const customInput = document.getElementById('customVehicleModel');
    if (customInput) customInput.value = '';
  }
}

function toRadians(value) {
  return (value * Math.PI) / 180;
}

function calculateDistanceMiles(lat1, lon1, lat2, lon2) {
  const earthRadiusMiles = 3958.8;
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthRadiusMiles * c;
}

function renderPricingGuide() {
  const guideList = document.getElementById('pricingGuideList');
  if (!guideList) return;
  guideList.replaceChildren();

  pricingGuide.forEach((item) => {
    const listItem = document.createElement('li');
    const label = document.createElement('span');
    const price = document.createElement('strong');

    label.textContent = item.label;
    price.textContent = item.price;

    listItem.appendChild(label);
    listItem.appendChild(price);
    guideList.appendChild(listItem);
  });
}

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
}

function showWin95Error(message) {
  const errorMsg = document.getElementById('win95ErrorMessage');
  const errorBox = document.getElementById('win95Error');
  const okBtn = document.getElementById('okWin95Error');
  if (errorMsg) errorMsg.textContent = message;
  if (errorBox) errorBox.classList.remove('hidden');
  if (okBtn) okBtn.focus();
  playErrorSound();
}

function hideWin95Error() {
  const errorBox = document.getElementById('win95Error');
  if (errorBox) errorBox.classList.add('hidden');
}

const savedVehicleQuotes = [];
let latestVehicleQuote = null;

function renderVehicleQuotes() {
  const list = document.getElementById('vehicleQuoteList');
  if (!list) return;

  list.replaceChildren();
  savedVehicleQuotes.forEach((quote, index) => {
    const item = document.createElement('div');
    item.className = 'vehicle-quote-item';

    const details = document.createElement('div');
    const name = document.createElement('p');
    name.className = 'vehicle-quote-name';
    name.textContent = `${index + 1}. ${quote.vehicleName}`;
    const description = document.createElement('p');
    description.className = 'vehicle-quote-details';
    description.textContent = quote.serviceName;
    details.append(name, description);

    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.className = 'remove-vehicle-btn';
    removeButton.textContent = 'Remove';
    removeButton.addEventListener('click', () => {
      savedVehicleQuotes.splice(index, 1);
      renderVehicleQuotes();
      calculateQuote();
    });

    item.append(details, removeButton);
    list.appendChild(item);
  });
}

function clearVehicleFields() {
  ['vehicleMake', 'vehicleModel', 'vehicleYear', 'vehicleType', 'vehicleSize', 'serviceLevel', 'seatMaterial', 'seatCount', 'condition']
    .forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
  const customInput = document.getElementById('customVehicleModel');
  if (customInput) customInput.value = '';
  const petInput = document.getElementById('petHair');
  if (petInput) petInput.checked = false;
  const odorInput = document.getElementById('odor');
  if (odorInput) odorInput.checked = false;
  const modelSelect = document.getElementById('vehicleModel');
  if (modelSelect) modelSelect.dataset.previousValue = '';
  populateVehicleModels();
  updateCustomModelField();
}

function addCurrentVehicle() {
  calculateQuote();
  if (!latestVehicleQuote || savedVehicleQuotes.length >= 15) return;

  savedVehicleQuotes.push(latestVehicleQuote);
  latestVehicleQuote = null;
  clearVehicleFields();
  renderVehicleQuotes();
  const customerMessage = document.getElementById('customerMessage');
  const customerName = document.getElementById('customerName')?.value.trim() || 'there';
  const vehicleWord = savedVehicleQuotes.length === 1 ? 'vehicle' : 'vehicles';

  if (customerMessage) {
    customerMessage.textContent = `Thanks ${customerName}! Your request for ${savedVehicleQuotes.length} selected ${vehicleWord} is ready. Add another vehicle or submit your appointment request.`;
  }
}

function calculateQuote(showEmptyFormError = false) {
  showEmptyFormError = showEmptyFormError === true;

  if (!showEmptyFormError) {
    hideWin95Error();
  }

  const serviceLocation = document.getElementById('serviceLocation')?.value || 'shop';
  const appointmentDate = document.getElementById('appointmentDate')?.value || '';
  const appointmentTime = document.getElementById('appointmentTime')?.value || '';
  const distanceInput = document.getElementById('distanceMiles');
  const distanceMiles = Number(distanceInput?.value || 0);

  const vehicleDetails = Array.from(document.querySelectorAll('.vehicle-identity-row')).map((row, index) => {
    const make = row.querySelector('.vehicle-make')?.value.trim() || '';
    const selectedModel = row.querySelector('.vehicle-model')?.value.trim() || '';
    const customModel = row.querySelector('.custom-vehicle-model')?.value?.trim() || '';
    return {
      number: index + 1,
      make,
      model: selectedModel === 'Other' ? customModel : selectedModel,
      year: row.querySelector('.vehicle-year')?.value.trim() || '',
      hasCustomModel: selectedModel === 'Other'
    };
  });

  const serviceDetails = Array.from(document.querySelectorAll('.vehicle-service-panel')).map((panel, index) => {
    const rawVehicleType = panel.querySelector('.vehicle-type')?.value || '';
    const rawCabType = panel.querySelector('.semi-truck-cab-type')?.value || '';
    return {
    number: index + 1,
    vehicleType: getEffectiveVehicleType(rawVehicleType),
    vehicleSize: panel.querySelector('.vehicle-size')?.value || '',
    hasTrailer: panel.querySelector('.has-trailer')?.checked || false,
    trailerType: panel.querySelector('.trailer-type')?.value || '',
    trailerLength: panel.querySelector('.trailer-length')?.value || '',
    trailerService: panel.querySelector('.trailer-service')?.value || '',
    trailerWheelPackageOnly: panel.querySelector('.trailer-wheel-package-only')?.checked || false,
    trailerWheelCleaning: panel.querySelector('.trailer-wheel-cleaning')?.value || '',
    trailerWheelCount: panel.querySelector('.trailer-wheel-count')?.value || '',
    trailerAluminumWheelPolishing: panel.querySelector('.trailer-aluminum-wheel-polishing')?.checked || false,
    truckCabExteriorService: panel.querySelector('.truck-cab-exterior-service')?.value || '',
    cabTruckWheelPackageOnly: panel.querySelector('.cab-truck-wheel-package-only')?.checked || false,
    truckCabExteriorWax: panel.querySelector('.truck-cab-exterior-wax')?.checked || false,
    truckCabExteriorPolishing: panel.querySelector('.truck-cab-exterior-polishing')?.checked || false,
    truckCabExteriorCeramic: panel.querySelector('.truck-cab-exterior-ceramic')?.checked || false,
    cabExteriorPolishing: panel.querySelector('.cab-exterior-polishing')?.checked || false,
    cabExteriorCeramic: panel.querySelector('.cab-exterior-ceramic')?.checked || false,
    dayCabExteriorService: panel.querySelector('.day-cab-exterior-service')?.value || '',
    sleeperCabExteriorService: panel.querySelector('.sleeper-cab-exterior-service')?.value || '',
    semiTruckCabType: getEffectiveCabType(rawVehicleType, rawCabType),
    semiTruckWheelPackageOnly: panel.querySelector('.semi-truck-wheel-package-only')?.checked || false,
    semiTruckInteriorService: panel.querySelector('.semi-truck-interior-service')?.value || '',
    sleeperRefrigerator: panel.querySelector('.sleeper-refrigerator')?.checked || false,
    sleeperBedMattressCount: panel.querySelector('.sleeper-bed-mattress-count')?.value || '',
    closetCount: panel.querySelector('.closet-count')?.value || '',
    sleeperCarpetsAndFlooring: panel.querySelector('.sleeper-carpets-flooring')?.checked || false,
    sleeperAdditionalWax: panel.querySelector('.sleeper-additional-wax')?.checked || false,
    dayCabAdditionalWax: panel.querySelector('.day-cab-additional-wax')?.checked || false,
    wheelCleaning: panel.querySelector('.wheel-cleaning')?.value || '',
    wheelCount: panel.querySelector('.wheel-count')?.value || '',
    aluminumWheelPolishing: panel.querySelector('.aluminum-wheel-polishing')?.checked || false,
    engineCleaning: panel.querySelector('.engine-cleaning')?.checked || false,
    waxCoatingDuration: panel.querySelector('.wax-coating-duration')?.value || '',
    exteriorService: panel.querySelector('.exterior-service')?.value || '',
    interiorService: panel.querySelector('.interior-service')?.value || '',
    fullDetail: panel.querySelector('.full-detail')?.checked || false,
    seatsOnly: panel.querySelector('.seats-only-package')?.checked || false,
    tvCount: panel.querySelector('.tv-count')?.value || '',
    microwaveCount: panel.querySelector('.microwave-count')?.value || '',
    mattressCount: panel.querySelector('.mattress-count')?.value || '',
    seatMaterial: panel.querySelector('.seat-material')?.value || '',
    seatCount: panel.querySelector('.seat-count')?.value || '',
    condition: panel.querySelector('.condition')?.value || '',
    carpetCleaning: panel.querySelector('.carpet-cleaning')?.checked || false,
    roofCleaning: panel.querySelector('.roof-cleaning')?.checked || false,
    seatbeltCleaning: panel.querySelector('.seatbelt-cleaning')?.checked || false,
    petHair: panel.querySelector('.pet-hair')?.checked || false,
    odor: panel.querySelector('.odor')?.checked || false
    };
  });

  const quoteWarning = document.getElementById('quoteWarning');
  const messageEl = document.getElementById('customerMessage');

  const missingFields = [];
  const invalidModelYears = [];
  vehicleDetails.forEach((vehicle) => {
    if (!vehicle.make) missingFields.push(`Vehicle ${vehicle.number} make`);
    if (!vehicle.model) missingFields.push(`Vehicle ${vehicle.number} model`);
    if (!vehicle.year) missingFields.push(`Vehicle ${vehicle.number} year`);
    if (vehicle.make && vehicle.model && vehicle.year && !vehicle.hasCustomModel) {
      const firstYear = getVehicleModelFirstYear(vehicle.make, vehicle.model);
      if (Number(vehicle.year) < firstYear) {
        invalidModelYears.push(`Vehicle ${vehicle.number} (${vehicle.make} ${vehicle.model}) must be model year ${firstYear} or newer`);
      }
    }
  });
  serviceDetails.forEach((detail) => {
    const hasTruckCabAddon = (detail.vehicleType === 'semiTruck' || detail.vehicleType === 'cabTruck') &&
      (Number(detail.tvCount) > 0 || Number(detail.microwaveCount) > 0 || Number(detail.mattressCount) > 0);
    const hasSleeperCabAddon = detail.vehicleType === 'semiTruck' && detail.semiTruckCabType === 'sleeperCab' &&
      (detail.sleeperRefrigerator || detail.sleeperBedMattressCount ||
        detail.sleeperCarpetsAndFlooring || detail.sleeperAdditionalWax);
    const hasClosetAddon = Number(detail.closetCount) > 0 &&
      (detail.vehicleType === 'cabTruck' ||
        (detail.vehicleType === 'semiTruck' && detail.semiTruckCabType === 'sleeperCab'));
    const hasWheelCountSelection = Boolean(detail.wheelCleaning) || detail.aluminumWheelPolishing;
    const hasBillableTrailerWheelService = Boolean(
      detail.trailerWheelCleaning || detail.trailerAluminumWheelPolishing
    );
    const hasCleaningSelection = detail.seatsOnly || detail.exteriorService || detail.interiorService || detail.fullDetail || detail.trailerService ||
      detail.seatMaterial || detail.seatCount ||
      detail.condition || detail.carpetCleaning || detail.roofCleaning || detail.seatbeltCleaning || detail.petHair || detail.odor || hasTruckCabAddon || hasSleeperCabAddon ||
      hasClosetAddon || detail.wheelCleaning || detail.engineCleaning || detail.waxCoatingDuration || detail.trailerWheelCleaning ||
      detail.trailerAluminumWheelPolishing ||
      detail.aluminumWheelPolishing ||
      detail.truckCabExteriorService || detail.dayCabExteriorService || detail.sleeperCabExteriorService ||
      detail.semiTruckWheelPackageOnly || detail.cabTruckWheelPackageOnly ||
      detail.trailerWheelPackageOnly || detail.semiTruckInteriorService ||
      detail.dayCabAdditionalWax || detail.cabExteriorPolishing || detail.cabExteriorCeramic ||
      detail.truckCabExteriorWax ||
      detail.truckCabExteriorPolishing || detail.truckCabExteriorCeramic;
    if (!hasCleaningSelection) missingFields.push(`Vehicle ${detail.number} cleaning option`);
    if (detail.seatsOnly && !detail.seatMaterial) missingFields.push(`Vehicle ${detail.number} seat material`);
    if (detail.seatsOnly && !detail.seatCount) missingFields.push(`Vehicle ${detail.number} seat count`);
    if (detail.carpetCleaning && !detail.vehicleType) {
      missingFields.push(`Vehicle ${detail.number} vehicle type for carpet cleaning pricing`);
    }
    if (detail.roofCleaning && !detail.vehicleType) {
      missingFields.push(`Vehicle ${detail.number} vehicle type for car roof cleaning pricing`);
    }
    if (detail.seatbeltCleaning && !detail.vehicleType) {
      missingFields.push(`Vehicle ${detail.number} vehicle type for seatbelt cleaning pricing`);
    }
    if (detail.engineCleaning && !detail.vehicleType) {
      missingFields.push(`Vehicle ${detail.number} vehicle type for engine cleaning pricing`);
    }
    if (detail.semiTruckWheelPackageOnly && !detail.semiTruckCabType) {
      missingFields.push(`Vehicle ${detail.number} day or sleeper cab type for the wheel-only package`);
    }
    if (detail.semiTruckWheelPackageOnly && !detail.wheelCleaning) {
      missingFields.push(`Vehicle ${detail.number} Basic or Full wheel cleaning for the wheel-only package`);
    }
    if (detail.cabTruckWheelPackageOnly && !detail.wheelCleaning) {
      missingFields.push(`Vehicle ${detail.number} Basic or Full wheel cleaning for the cab wheel-only package`);
    }
    if (detail.trailerWheelPackageOnly && !detail.trailerWheelCleaning) {
      missingFields.push(`Vehicle ${detail.number} Basic or Full trailer wheel cleaning for the trailer wheel-only package`);
    }
    if (detail.petHair && !detail.carpetCleaning && !detail.vehicleType) {
      missingFields.push(`Vehicle ${detail.number} vehicle type for pet hair removal pricing`);
    }
    if (Boolean(detail.seatMaterial) !== Boolean(detail.seatCount)) {
      missingFields.push(`Vehicle ${detail.number} seat type and seat count`);
    }
    if (hasWheelCountSelection && (!Number.isSafeInteger(Number(detail.wheelCount)) || Number(detail.wheelCount) < 1)) {
      missingFields.push(`Vehicle ${detail.number} wheel count must be a whole number greater than zero`);
    }
    if (hasBillableTrailerWheelService &&
      (!Number.isSafeInteger(Number(detail.trailerWheelCount)) || Number(detail.trailerWheelCount) < 0)) {
      missingFields.push(`Vehicle ${detail.number} trailer wheel count must be a whole number greater than zero`);
    }
    if (detail.aluminumWheelPolishing && !detail.wheelCleaning) {
      missingFields.push(`Vehicle ${detail.number} must select Basic or Full wheel cleaning before adding aluminum polishing`);
    }
    if (detail.trailerAluminumWheelPolishing && !detail.trailerWheelCleaning) {
      missingFields.push(`Vehicle ${detail.number} must select Basic or Full trailer wheel cleaning before adding aluminum polishing`);
    }
    if (detail.vehicleType === 'semiTruck' && detail.semiTruckInteriorService && !detail.semiTruckCabType) {
      missingFields.push(`Vehicle ${detail.number} semi-truck cab type`);
    }
    const trailerDetailsRequired = (detail.vehicleType === 'semiTruck' || detail.vehicleType === 'cabTruck') &&
      detail.hasTrailer && !detail.trailerWheelPackageOnly;
    if (trailerDetailsRequired && !detail.trailerType) {
      missingFields.push(`Vehicle ${detail.number} trailer type`);
    }
    if (trailerDetailsRequired && !detail.trailerLength) {
      missingFields.push(`Vehicle ${detail.number} trailer length`);
    }
    if (detail.vehicleType === 'semiTruck' || detail.vehicleType === 'cabTruck') {
      [['tvCount', 'TV screen'], ['microwaveCount', 'microwave']].forEach(([key, label]) => {
        const quantity = detail[key];
        if (quantity && (!Number.isSafeInteger(Number(quantity)) || Number(quantity) < 0)) {
          missingFields.push(`Vehicle ${detail.number} ${label} quantity must be a whole number`);
        }
      });
    }
  });

  if (missingFields.length > 0) {
    if (showEmptyFormError) {
      if (missingFields.length > 0) {
        showWin95Error(`Please fill in: ${missingFields.join(', ')}.`);
      } else {
        showWin95Error(invalidModelYears.join('. '));
      }
    }
    if (quoteWarning) quoteWarning.classList.remove('hidden');
    if (messageEl) messageEl.textContent = 'Please complete the required customer and vehicle details before requesting an appointment.';
    return false;
  }

  if (invalidModelYears.length > 0) {
    if (showEmptyFormError) {
      showWin95Error(`${invalidModelYears.join('. ')}.`);
    }
    if (quoteWarning) quoteWarning.classList.remove('hidden');
    if (messageEl) messageEl.textContent = 'Please select a model year from the year this vehicle model was first released.';
    return false;
  }

  if (quoteWarning) quoteWarning.classList.add('hidden');

  let total = 0;
  const selectedItems = [];

  const travelFee = serviceLocation === 'mobile' && distanceMiles > 0 ? 20 + (distanceMiles * 2) * 2 : 0;
  serviceDetails.forEach((detail) => {
    const vehiclePrefix = `Vehicle ${detail.number} `;
    const needsHeavyVehicleQuote = heavyVehicleTypes.has(detail.vehicleType);
    const isSleeperCab = detail.vehicleType === 'semiTruck' && detail.semiTruckCabType === 'sleeperCab';
    const isDayCab = detail.vehicleType === 'semiTruck' && detail.semiTruckCabType === 'dayCab';
    if (detail.fullDetail) {
      if (needsHeavyVehicleQuote && detail.vehicleType !== 'cabTruck') {
        selectedItems.push(`${vehiclePrefix}${getVehicleServiceLabel(detail, 'full')}: Custom quote`);
      } else {
        const fullDetailPrice = getVehicleServicePrice(detail, 'full');
        if (fullDetailPrice > 0) {
          total += fullDetailPrice;
          selectedItems.push(`${vehiclePrefix}${getVehicleServiceLabel(detail, 'full')}: ${formatCurrency(fullDetailPrice)}`);
        }
      }
    } else {
      [['exteriorService', 'Exterior'], ['interiorService', 'Interior']].forEach(([serviceKey, category]) => {
        const service = detail[serviceKey];
        if (!service) return;
        if (needsHeavyVehicleQuote && detail.vehicleType !== 'cabTruck') {
          selectedItems.push(`${vehiclePrefix}${category} - ${getVehicleServiceLabel(detail, service)}: Custom quote`);
        } else {
          const servicePrice = getVehicleServicePrice(detail, service);
          if (servicePrice > 0) {
            total += servicePrice;
            selectedItems.push(`${vehiclePrefix}${category} - ${getVehicleServiceLabel(detail, service)}: ${formatCurrency(servicePrice)}`);
          }
        }
      });
    }

    if (detail.waxCoatingDuration) {
      const vehicleCategory = detail.vehicleType === 'truck' ? 'truck' : 'small';
      const waxCoatingPrice = waxCoatingPricing[vehicleCategory][detail.waxCoatingDuration];
      if (waxCoatingPrice) {
        if (needsHeavyVehicleQuote) {
          selectedItems.push(`${vehiclePrefix}${waxCoatingLabels[detail.waxCoatingDuration]}: Custom quote`);
        } else {
          total += waxCoatingPrice;
          selectedItems.push(`${vehiclePrefix}${waxCoatingLabels[detail.waxCoatingDuration]}: ${formatCurrency(waxCoatingPrice)}`);
        }
      }
    }

    if (detail.engineCleaning) {
      const engineCleaningPrice = needsHeavyVehicleQuote
        ? getEngineCleaningPrice('sedan')
        : getEngineCleaningPrice(detail.vehicleType);
      total += engineCleaningPrice;
      selectedItems.push(`${vehiclePrefix}engine cleaning: ${formatCurrency(engineCleaningPrice)}`);
    }

    if (detail.truckCabExteriorService) {
      const price = truckCabExteriorPricing[detail.truckCabExteriorService];
      total += price;
      selectedItems.push(`${vehiclePrefix}${truckCabExteriorServiceLabel[detail.truckCabExteriorService]}: ${formatCurrency(price)}`);
    }
    if (detail.vehicleType === 'semiTruck' && detail.dayCabExteriorService) {
      const price = getCabExteriorPrice(detail, detail.dayCabExteriorService);
      total += price;
      selectedItems.push(`${vehiclePrefix}${dayCabExteriorServiceLabel[detail.dayCabExteriorService]}: ${formatCurrency(price)}`);
    }
    [
      [detail.truckCabExteriorWax, 'wax'],
      [detail.truckCabExteriorPolishing, 'polishing'],
      [detail.truckCabExteriorCeramic, 'ceramic']
    ].forEach(([selected, service]) => {
      if (!selected) return;
      const price = truckCabExteriorPricing[service];
      total += price;
      selectedItems.push(`${vehiclePrefix}${truckCabExteriorServiceLabel[service]}: ${formatCurrency(price)}`);
    });

    if (detail.vehicleType === 'semiTruck' && detail.sleeperCabExteriorService) {
      const price = getCabExteriorPrice(detail, detail.sleeperCabExteriorService);
      total += price;
      selectedItems.push(`${vehiclePrefix}${sleeperCabExteriorServiceLabel[detail.sleeperCabExteriorService]}: ${formatCurrency(price)}`);
    }
    if (detail.vehicleType === 'semiTruck' && detail.cabExteriorPolishing) {
      const cabLabel = isDayCab ? 'Day cab' : 'Sleeper cab';
      const price = getCabExteriorPrice(detail, 'polishing');
      total += price;
      selectedItems.push(`${vehiclePrefix}${cabLabel} polishing: ${formatCurrency(price)}`);
    }
    if (detail.vehicleType === 'semiTruck' && detail.cabExteriorCeramic) {
      const cabLabel = isDayCab ? 'Day cab' : 'Sleeper cab';
      const price = getCabExteriorPrice(detail, 'ceramic');
      total += price;
      selectedItems.push(`${vehiclePrefix}${cabLabel} ceramic coating: ${formatCurrency(price)}`);
    }

    if (detail.vehicleType === 'semiTruck' && detail.semiTruckInteriorService && detail.semiTruckCabType) {
      const price = getSemiTruckInteriorPrice(detail);
      total += price;
      selectedItems.push(`${vehiclePrefix}${getSemiTruckCabInteriorServiceLabel(detail)}: ${formatCurrency(price)}`);
    }
    if (detail.vehicleType === 'semiTruck' && detail.semiTruckCabType === 'dayCab' &&
      detail.dayCabAdditionalWax) {
      total += sleeperCabAddOnPricing.additionalWax;
      selectedItems.push(`${vehiclePrefix}Day cab additional wax: ${formatCurrency(sleeperCabAddOnPricing.additionalWax)}`);
    }

    const conditionFee = conditionFees[detail.condition] ?? 0;
    if (conditionFee > 0) {
      total += conditionFee;
      selectedItems.push(`${vehiclePrefix}condition: ${formatCurrency(conditionFee)}`);
    }

    if (detail.seatMaterial && detail.seatCount) {
      const customSeatType = detail.seatMaterial === 'premium' ? 'leather' : detail.seatMaterial;
      const customSeatPrice = getSeatPrice(customSeatType, detail.seatCount);
      if (customSeatPrice > 0) {
        const materialLabel = detail.seatMaterial === 'cloth'
          ? 'Fabric'
          : detail.seatMaterial === 'premium'
            ? 'Premium leather'
            : 'Leather';
        const isDeepSeatDetailing = detail.vehicleType === 'semiTruck' &&
          (detail.semiTruckCabType === 'dayCab' || detail.semiTruckCabType === 'sleeperCab');
        const seatLabel = isDeepSeatDetailing
          ? `${materialLabel} deep seat detailing (${detail.seatCount} seats)`
          : `${materialLabel} seat cleaning (${detail.seatCount} seats)`;
        total += customSeatPrice;
        selectedItems.push(`${vehiclePrefix}${seatLabel}: ${formatCurrency(customSeatPrice)}`);
      }
    }

    const wheelCount = Number(detail.wheelCount || 0);
    const basicWheelCleaningIncluded = detail.truckCabExteriorService === 'full' && detail.wheelCleaning === 'basic';
    if (detail.wheelCleaning && !basicWheelCleaningIncluded && wheelCount > 0) {
      const wheelCleaningPrice = wheelCount * standardWheelServicePricing[detail.wheelCleaning];
      total += wheelCleaningPrice;
      selectedItems.push(`${vehiclePrefix}${wheelCleaningLabel[detail.wheelCleaning]} (${getWheelCountLabel(wheelCount)}): ${formatCurrency(wheelCleaningPrice)}`);
    }
    if (detail.aluminumWheelPolishing && wheelCount > 0) {
      const polishingPrice = wheelCount * wheelServicePricing.aluminumPolishing;
      total += polishingPrice;
      selectedItems.push(`${vehiclePrefix}Aluminum wheel polishing (${getWheelCountLabel(wheelCount)}): ${formatCurrency(polishingPrice)}`);
    }

    const trailerWheelCount = Number(detail.trailerWheelCount || 0);
    if (detail.trailerWheelPackageOnly) {
      selectedItems.push(`${vehiclePrefix}Trailer wheel package only`);
    }
    if (detail.trailerWheelCleaning && trailerWheelCount > 0) {
      const trailerWheelCleaningPrice = trailerWheelCount * standardWheelServicePricing[detail.trailerWheelCleaning];
      total += trailerWheelCleaningPrice;
      selectedItems.push(`${vehiclePrefix}Trailer ${wheelCleaningLabel[detail.trailerWheelCleaning]} (${getWheelCountLabel(trailerWheelCount)}): ${formatCurrency(trailerWheelCleaningPrice)}`);
    }
    if (detail.trailerAluminumWheelPolishing && trailerWheelCount > 0) {
      const price = trailerWheelCount * wheelServicePricing.aluminumPolishing;
      total += price;
      selectedItems.push(`${vehiclePrefix}Trailer aluminum wheel polishing (${getWheelCountLabel(trailerWheelCount)}): ${formatCurrency(price)}`);
    }

    if (detail.carpetCleaning) {
      const carpetCleaningPrice = needsHeavyVehicleQuote
        ? getCarpetCleaningPrice('sedan', detail.petHair)
        : getCarpetCleaningPrice(detail.vehicleType, detail.petHair);
      total += carpetCleaningPrice;
      selectedItems.push(`${vehiclePrefix}carpet cleaning${detail.petHair ? ' with pet hair/heavy debris' : ''}: ${formatCurrency(carpetCleaningPrice)}`);
    }

    if (detail.roofCleaning) {
      const roofCleaningPrice = needsHeavyVehicleQuote
        ? getRoofCleaningPrice('sedan')
        : getRoofCleaningPrice(detail.vehicleType);
      total += roofCleaningPrice;
      selectedItems.push(`${vehiclePrefix}car roof cleaning: ${formatCurrency(roofCleaningPrice)}`);
    }

    if (detail.seatbeltCleaning) {
      const seatbeltCleaningPrice = needsHeavyVehicleQuote
        ? getSeatbeltCleaningPrice('sedan')
        : getSeatbeltCleaningPrice(detail.vehicleType);
      total += seatbeltCleaningPrice;
      selectedItems.push(`${vehiclePrefix}car seatbelt cleaning: ${formatCurrency(seatbeltCleaningPrice)}`);
    }

    if (detail.petHair && !detail.carpetCleaning) {
      if (needsHeavyVehicleQuote) {
        const petHairLabel = isSleeperCab
          ? 'sleeper cab pet hair removal'
          : isDayCab
            ? 'day cab pet hair removal'
            : 'pet hair removal';
        const petHairFee = getPetHairRemovalPrice('sedan');
        total += petHairFee;
        selectedItems.push(`${vehiclePrefix}${petHairLabel}: ${formatCurrency(petHairFee)}`);
      } else {
        const petHairFee = getPetHairRemovalPrice(detail.vehicleType);
        total += petHairFee;
        selectedItems.push(`${vehiclePrefix}pet hair removal: ${formatCurrency(petHairFee)}`);
      }
    }

    if (detail.odor) {
      const odorFee = isSleeperCab
        ? sleeperCabAddOnPricing.odor
        : ODOR_REMOVAL_FEE;
      if (needsHeavyVehicleQuote) {
        const odorLabel = isSleeperCab
          ? 'sleeper cab odor treatment'
          : isDayCab
            ? 'day cab odor treatment'
            : 'odor treatment';
        total += odorFee;
        selectedItems.push(`${vehiclePrefix}${odorLabel}: ${formatCurrency(odorFee)}`);
      } else {
        total += odorFee;
        selectedItems.push(`${vehiclePrefix}odor treatment: ${formatCurrency(odorFee)}`);
      }
    }
    if ((detail.vehicleType === 'semiTruck' || detail.vehicleType === 'cabTruck') &&
      detail.hasTrailer && detail.trailerService) {
      const price = getTrailerServicePrice(detail.trailerService, detail.trailerLength);
      total += price;
      selectedItems.push(`${vehiclePrefix}${trailerServiceLabel[detail.trailerService]} (${detail.trailerLength} ft): ${formatCurrency(price)}`);
    }

    if (detail.vehicleType === 'semiTruck' || detail.vehicleType === 'cabTruck') {
      const tvCount = Number(detail.tvCount || 0);
      const microwaveCount = Number(detail.microwaveCount || 0);
      const closetCount = isSleeperCab || detail.vehicleType === 'cabTruck'
        ? Number(detail.closetCount || 0)
        : 0;
      if (tvCount > 0) {
        const price = tvCount * truckCabAddOnPricing.tv;
        total += price;
        selectedItems.push(`${vehiclePrefix}${tvCount} TV screen${tvCount === 1 ? '' : 's'}: ${formatCurrency(price)}`);
      }
      if (microwaveCount > 0) {
        const price = microwaveCount * (isSleeperCab
          ? sleeperCabAddOnPricing.microwave
          : truckCabAddOnPricing.microwave);
        total += price;
        selectedItems.push(`${vehiclePrefix}${microwaveCount} microwave${microwaveCount === 1 ? '' : 's'}: ${formatCurrency(price)}`);
      }
      if (!isSleeperCab && detail.mattressCount) {
        const price = truckCabAddOnPricing.mattress[detail.mattressCount] || 0;
        total += price;
        selectedItems.push(`${vehiclePrefix}${detail.mattressCount} mattress${detail.mattressCount === '1' ? '' : 'es'}: ${formatCurrency(price)}`);
      }
      if (isSleeperCab && detail.sleeperRefrigerator) {
        total += sleeperCabAddOnPricing.refrigerator;
        selectedItems.push(`${vehiclePrefix}sleeper cab refrigerator cleaning: ${formatCurrency(sleeperCabAddOnPricing.refrigerator)}`);
      }
      if (isSleeperCab && detail.sleeperBedMattressCount) {
        const price = Number(detail.sleeperBedMattressCount) * sleeperCabAddOnPricing.bedMattress;
        total += price;
        selectedItems.push(`${vehiclePrefix}sleeper cab bed/mattress cleaning (${detail.sleeperBedMattressCount}): ${formatCurrency(price)}`);
      }
      if (closetCount > 0) {
        const cabLabel = isSleeperCab ? 'sleeper cab' : 'cab truck';
        const price = closetCount * truckCabAddOnPricing.closet;
        total += price;
        selectedItems.push(`${vehiclePrefix}${closetCount} ${cabLabel} closet${closetCount === 1 ? '' : 's'}: ${formatCurrency(price)}`);
      }
      if (isSleeperCab && detail.sleeperCarpetsAndFlooring) {
        total += sleeperCabAddOnPricing.carpetsAndFlooring;
        selectedItems.push(`${vehiclePrefix}sleeper cab carpets and flooring: ${formatCurrency(sleeperCabAddOnPricing.carpetsAndFlooring)}`);
      }
      if (isSleeperCab && detail.sleeperAdditionalWax) {
        total += sleeperCabAddOnPricing.additionalWax;
        selectedItems.push(`${vehiclePrefix}additional sleeper cab wax: ${formatCurrency(sleeperCabAddOnPricing.additionalWax)}`);
      }
    }
  });

  total += travelFee;
  if (travelFee > 0) {
    selectedItems.push(`Mobile service fee: ${formatCurrency(travelFee)} ($20 base fee plus ${distanceMiles * 2} round-trip miles @ $2/mile)`);
  }

  const allVehicleSummary = vehicleDetails.map((vehicle, index) => {
    const detail = serviceDetails[index] || {};
    const identity = [vehicle.year, vehicle.make, vehicle.model].filter(Boolean).join(' ');
    const vehicleDescription = [identity, getVehicleTypeDescription(detail)].filter(Boolean).join(' — ');
    return `Vehicle ${vehicle.number}: ${vehicleDescription}`;
  }).join(' | ');

  const vehicleDetailsSummary = vehicleDetails.map((vehicle, index) => {
    const detail = serviceDetails[index] || {};
    const isSleeperCab = detail.vehicleType === 'semiTruck' && detail.semiTruckCabType === 'sleeperCab';
    const isDayCab = detail.vehicleType === 'semiTruck' && detail.semiTruckCabType === 'dayCab';
    const identity = [vehicle.year, vehicle.make, vehicle.model].filter(Boolean).join(' ');
    const vehicleDescription = [identity, getVehicleTypeDescription(detail)].filter(Boolean).join(' — ');
    const services = [];
    if (detail.fullDetail) {
      services.push(getVehicleServiceLabel(detail, 'full'));
    } else {
      if (detail.exteriorService) services.push(getVehicleServiceLabel(detail, detail.exteriorService));
      if (detail.interiorService) services.push(getVehicleServiceLabel(detail, detail.interiorService));
    }
    if (detail.waxCoatingDuration) {
      services.push(waxCoatingLabels[detail.waxCoatingDuration]);
    }
    if (detail.engineCleaning) services.push('Engine cleaning');
    if (detail.truckCabExteriorService) {
      services.push(truckCabExteriorServiceLabel[detail.truckCabExteriorService]);
    }
    if (detail.cabTruckWheelPackageOnly) services.push('Cab truck wheel package only');
    if (detail.truckCabExteriorWax) services.push(truckCabExteriorServiceLabel.wax);
    if (detail.truckCabExteriorPolishing) services.push(truckCabExteriorServiceLabel.polishing);
    if (detail.truckCabExteriorCeramic) services.push(truckCabExteriorServiceLabel.ceramic);
    if (detail.vehicleType === 'semiTruck' && detail.sleeperCabExteriorService) {
      services.push(sleeperCabExteriorServiceLabel[detail.sleeperCabExteriorService]);
    }
    if (detail.vehicleType === 'semiTruck' && detail.dayCabExteriorService) {
      services.push(dayCabExteriorServiceLabel[detail.dayCabExteriorService]);
    }
    if (detail.vehicleType === 'semiTruck' && detail.cabExteriorPolishing) {
      services.push(isDayCab ? 'Day cab polishing' : 'Sleeper cab polishing');
    }
    if (detail.vehicleType === 'semiTruck' && detail.cabExteriorCeramic) {
      services.push(isDayCab ? 'Day cab ceramic coating' : 'Sleeper cab ceramic coating');
    }
    if (detail.semiTruckWheelPackageOnly) services.push('Wheel package only');
    if (detail.vehicleType === 'semiTruck' && detail.semiTruckInteriorService) {
      services.push(getSemiTruckCabInteriorServiceLabel(detail));
    }
    if (detail.vehicleType === 'semiTruck' && detail.semiTruckCabType === 'dayCab' &&
      detail.dayCabAdditionalWax) {
      services.push('Day cab additional wax');
    }
    if (detail.seatMaterial && detail.seatCount) {
      const materialLabel = detail.seatMaterial === 'cloth'
        ? 'Fabric'
        : detail.seatMaterial === 'premium'
          ? 'Premium leather'
          : 'Leather';
      const isDeepSeatDetailing = detail.vehicleType === 'semiTruck' &&
        (detail.semiTruckCabType === 'dayCab' || detail.semiTruckCabType === 'sleeperCab');
      services.push(isDeepSeatDetailing
        ? `${materialLabel} deep seat detailing (${detail.seatCount})`
        : `${materialLabel} seats (${detail.seatCount})`);
    }
    const basicWheelCleaningIncluded = detail.truckCabExteriorService === 'full' && detail.wheelCleaning === 'basic';
    if (detail.wheelCleaning) {
      const includedWithFullDetail = detail.truckCabExteriorService === 'full' &&
        detail.wheelCleaning === 'basic';
      const includedLabel = includedWithFullDetail ? ' — included with full exterior detail' : '';
      services.push(`${wheelCleaningLabel[detail.wheelCleaning]} (${getWheelCountLabel(Number(detail.wheelCount))}${includedLabel})`);
    }
    if (detail.aluminumWheelPolishing) {
      services.push(`Aluminum wheel polishing (${getWheelCountLabel(Number(detail.wheelCount))})`);
    }
    if (detail.trailerWheelCleaning) {
      services.push(`Trailer ${wheelCleaningLabel[detail.trailerWheelCleaning]} (${getWheelCountLabel(Number(detail.trailerWheelCount))})`);
    }
    if (detail.trailerWheelPackageOnly) services.push('Trailer wheel package only');
    if (detail.trailerAluminumWheelPolishing) {
      services.push(`Trailer aluminum wheel polishing (${getWheelCountLabel(Number(detail.trailerWheelCount))})`);
    }
    if (detail.carpetCleaning) {
      services.push(detail.petHair ? 'Carpet cleaning with pet hair/heavy debris' : 'Carpet cleaning');
    }
    if (detail.roofCleaning) services.push('Car roof cleaning');
    if (detail.seatbeltCleaning) services.push('Car seatbelt cleaning');
    if (detail.petHair && !detail.carpetCleaning) {
      services.push(isSleeperCab
        ? 'Sleeper cab pet hair removal'
        : isDayCab
          ? 'Day cab pet hair removal'
          : 'Pet hair removal');
    }
    if (detail.odor) {
      services.push(isSleeperCab
        ? 'Sleeper cab odor treatment'
        : isDayCab
          ? 'Day cab odor treatment'
          : 'Odor treatment');
    }
    if (detail.vehicleType === 'semiTruck' || detail.vehicleType === 'cabTruck') {
      if (Number(detail.tvCount) > 0) services.push(`TV screen cleaning (${detail.tvCount})`);
      if (Number(detail.microwaveCount) > 0) services.push(`Microwave cleaning (${detail.microwaveCount})`);
      if (detail.mattressCount && !isSleeperCab) services.push(`Mattress cleaning (${detail.mattressCount})`);
      if (isSleeperCab) {
        if (detail.sleeperRefrigerator) services.push('Sleeper cab refrigerator cleaning');
        if (detail.sleeperBedMattressCount) {
          services.push(`Sleeper cab bed/mattress cleaning (${detail.sleeperBedMattressCount})`);
        }
        if (detail.sleeperCarpetsAndFlooring) services.push('Sleeper cab carpets and flooring');
        if (detail.sleeperAdditionalWax) services.push('Additional sleeper cab wax');
      }
      if (Number(detail.closetCount) > 0 && (isSleeperCab || detail.vehicleType === 'cabTruck')) {
        const cabLabel = isSleeperCab ? 'Sleeper cab' : 'Cab truck';
        services.push(`${cabLabel} closet cleaning (${detail.closetCount})`);
      }
    }
    if ((detail.vehicleType === 'semiTruck' || detail.vehicleType === 'cabTruck') &&
      detail.hasTrailer && detail.trailerService) {
      services.push(`${trailerServiceLabel[detail.trailerService]} (${detail.trailerLength} ft)`);
    }
    return `${vehicleDescription || `Vehicle ${vehicle.number}`}: ${services.join(' + ')}`;
  }).join('\n');

  const vehicleCount = Number(document.getElementById('vehicleCount')?.value || 1);
  const appointmentLabel = appointmentDate && appointmentTime
    ? new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(`${appointmentDate}T${appointmentTime}`))
    : 'appointment time to be confirmed';

  const firstVehicleServices = serviceDetails[0]?.fullDetail
    ? [getVehicleServiceLabel(serviceDetails[0], 'full')]
    : [
      serviceDetails[0]?.exteriorService && getVehicleServiceLabel(serviceDetails[0], serviceDetails[0].exteriorService),
      serviceDetails[0]?.interiorService && getVehicleServiceLabel(serviceDetails[0], serviceDetails[0].interiorService)
    ];
  if (serviceDetails[0]?.waxCoatingDuration) {
    firstVehicleServices.push(waxCoatingLabels[serviceDetails[0].waxCoatingDuration]);
  }
  if (serviceDetails[0]?.seatMaterial && serviceDetails[0]?.seatCount) {
    const materialLabel = serviceDetails[0].seatMaterial === 'cloth'
      ? 'Fabric'
      : serviceDetails[0].seatMaterial === 'premium'
        ? 'Premium leather'
        : 'Leather';
    const firstVehicleIsDeepSeatDetailing = serviceDetails[0].vehicleType === 'semiTruck' &&
      (serviceDetails[0].semiTruckCabType === 'dayCab' ||
        serviceDetails[0].semiTruckCabType === 'sleeperCab');
    firstVehicleServices.push(firstVehicleIsDeepSeatDetailing
      ? `${materialLabel} deep seat detailing (${serviceDetails[0].seatCount})`
      : `${materialLabel} seats (${serviceDetails[0].seatCount})`);
  }
  if (serviceDetails[0]?.petHair && !serviceDetails[0]?.carpetCleaning) {
    const firstVehicleIsSleeperCab =
      serviceDetails[0].vehicleType === 'semiTruck' && serviceDetails[0].semiTruckCabType === 'sleeperCab';
    const firstVehicleIsDayCab =
      serviceDetails[0].vehicleType === 'semiTruck' && serviceDetails[0].semiTruckCabType === 'dayCab';
    firstVehicleServices.push(firstVehicleIsSleeperCab
      ? 'Sleeper cab pet hair removal'
      : firstVehicleIsDayCab
        ? 'Day cab pet hair removal'
        : 'Pet hair removal');
  }
  if (serviceDetails[0]?.odor) {
    const firstVehicleIsSleeperCab =
      serviceDetails[0].vehicleType === 'semiTruck' && serviceDetails[0].semiTruckCabType === 'sleeperCab';
    const firstVehicleIsDayCab =
      serviceDetails[0].vehicleType === 'semiTruck' && serviceDetails[0].semiTruckCabType === 'dayCab';
    firstVehicleServices.push(firstVehicleIsSleeperCab
      ? 'Sleeper cab odor treatment'
      : firstVehicleIsDayCab
        ? 'Day cab odor treatment'
        : 'Odor treatment');
  }
  if (serviceDetails[0]?.vehicleType === 'semiTruck' || serviceDetails[0]?.vehicleType === 'cabTruck') {
    if (Number(serviceDetails[0].tvCount) > 0) firstVehicleServices.push(`TV screen cleaning (${serviceDetails[0].tvCount})`);
    if (Number(serviceDetails[0].microwaveCount) > 0) firstVehicleServices.push(`Microwave cleaning (${serviceDetails[0].microwaveCount})`);
    const firstVehicleIsSleeperCab =
      serviceDetails[0].vehicleType === 'semiTruck' && serviceDetails[0].semiTruckCabType === 'sleeperCab';
    if (serviceDetails[0].mattressCount && !firstVehicleIsSleeperCab) {
      firstVehicleServices.push(`Mattress cleaning (${serviceDetails[0].mattressCount})`);
    }
    if (firstVehicleIsSleeperCab) {
      if (serviceDetails[0].sleeperRefrigerator) firstVehicleServices.push('Sleeper cab refrigerator cleaning');
      if (serviceDetails[0].sleeperBedMattressCount) {
        firstVehicleServices.push(`Sleeper cab bed/mattress cleaning (${serviceDetails[0].sleeperBedMattressCount})`);
      }
      if (serviceDetails[0].sleeperCarpetsAndFlooring) firstVehicleServices.push('Sleeper cab carpets and flooring');
      if (serviceDetails[0].sleeperAdditionalWax) firstVehicleServices.push('Additional sleeper cab wax');
    }
    if (Number(serviceDetails[0].closetCount) > 0 &&
      (firstVehicleIsSleeperCab || serviceDetails[0].vehicleType === 'cabTruck')) {
      const cabLabel = firstVehicleIsSleeperCab ? 'Sleeper cab' : 'Cab truck';
      firstVehicleServices.push(`${cabLabel} closet cleaning (${serviceDetails[0].closetCount})`);
    }
  }
  const firstVehicleBasicWheelCleaningIncluded =
    serviceDetails[0]?.truckCabExteriorService === 'full' && serviceDetails[0]?.wheelCleaning === 'basic';
  if (serviceDetails[0]?.wheelCleaning && !firstVehicleBasicWheelCleaningIncluded) {
    firstVehicleServices.push(`${wheelCleaningLabel[serviceDetails[0].wheelCleaning]} (${getWheelCountLabel(Number(serviceDetails[0].wheelCount))})`);
  }
  if (serviceDetails[0]?.aluminumWheelPolishing) {
    firstVehicleServices.push(`Aluminum wheel polishing (${getWheelCountLabel(Number(serviceDetails[0].wheelCount))})`);
  }
  if (serviceDetails[0]?.trailerWheelCleaning) {
    firstVehicleServices.push(`Trailer ${wheelCleaningLabel[serviceDetails[0].trailerWheelCleaning]} (${getWheelCountLabel(Number(serviceDetails[0].trailerWheelCount))})`);
  }
  if (serviceDetails[0]?.trailerWheelPackageOnly) {
    firstVehicleServices.push('Trailer wheel package only');
  }
  if (serviceDetails[0]?.trailerAluminumWheelPolishing) {
    firstVehicleServices.push(`Trailer aluminum wheel polishing (${getWheelCountLabel(Number(serviceDetails[0].trailerWheelCount))})`);
  }
  if (serviceDetails[0]?.truckCabExteriorService) {
    firstVehicleServices.push(truckCabExteriorServiceLabel[serviceDetails[0].truckCabExteriorService]);
  }
  if (serviceDetails[0]?.cabTruckWheelPackageOnly) {
    firstVehicleServices.push('Cab truck wheel package only');
  }
  if (serviceDetails[0]?.truckCabExteriorWax) {
    firstVehicleServices.push(truckCabExteriorServiceLabel.wax);
  }
  if (serviceDetails[0]?.truckCabExteriorPolishing) {
    firstVehicleServices.push(truckCabExteriorServiceLabel.polishing);
  }
  if (serviceDetails[0]?.truckCabExteriorCeramic) {
    firstVehicleServices.push(truckCabExteriorServiceLabel.ceramic);
  }
  if (serviceDetails[0]?.vehicleType === 'semiTruck' && serviceDetails[0]?.sleeperCabExteriorService) {
    firstVehicleServices.push(sleeperCabExteriorServiceLabel[serviceDetails[0].sleeperCabExteriorService]);
  }
  if (serviceDetails[0]?.vehicleType === 'semiTruck' && serviceDetails[0]?.dayCabExteriorService) {
    firstVehicleServices.push(dayCabExteriorServiceLabel[serviceDetails[0].dayCabExteriorService]);
  }
  if (serviceDetails[0]?.vehicleType === 'semiTruck' &&
    serviceDetails[0]?.cabExteriorPolishing) {
    firstVehicleServices.push(serviceDetails[0].semiTruckCabType === 'dayCab'
      ? 'Day cab polishing'
      : 'Sleeper cab polishing');
  }
  if (serviceDetails[0]?.vehicleType === 'semiTruck' &&
    serviceDetails[0]?.cabExteriorCeramic) {
    firstVehicleServices.push(serviceDetails[0].semiTruckCabType === 'dayCab'
      ? 'Day cab ceramic coating'
      : 'Sleeper cab ceramic coating');
  }
  if (serviceDetails[0]?.semiTruckWheelPackageOnly) {
    firstVehicleServices.push('Wheel package only');
  }
  if (serviceDetails[0]?.vehicleType === 'semiTruck' && serviceDetails[0]?.semiTruckInteriorService) {
    firstVehicleServices.push(getSemiTruckCabInteriorServiceLabel(serviceDetails[0]));
  }
  if (serviceDetails[0]?.vehicleType === 'semiTruck' &&
    serviceDetails[0]?.semiTruckCabType === 'dayCab' &&
    serviceDetails[0]?.dayCabAdditionalWax) {
    firstVehicleServices.push('Day cab additional wax');
  }
  if ((serviceDetails[0]?.vehicleType === 'semiTruck' || serviceDetails[0]?.vehicleType === 'cabTruck') &&
    serviceDetails[0]?.hasTrailer &&
    serviceDetails[0]?.trailerService) {
    firstVehicleServices.push(`${trailerServiceLabel[serviceDetails[0].trailerService]} (${serviceDetails[0].trailerLength} ft)`);
  }

  latestVehicleQuote = {
    total,
    vehicleName: allVehicleSummary || 'Vehicle details to be confirmed',
    serviceName: firstVehicleServices.filter(Boolean).join(' + ') || 'Selected services'
  };

  const locationLabel = serviceLocation === 'shop' ? 'Shop' : 'Mobile';
  const priceBreakdown = selectedItems.length
    ? `\n\nEstimated price details:\n${selectedItems.join('\n')}`
    : '';
  const hasCustomQuote = selectedItems.some((item) => item.endsWith('Custom quote'));
  const estimatedTotal = hasCustomQuote
    ? total > 0
      ? `${formatCurrency(total)} + custom quote`
      : 'Custom quote'
    : formatCurrency(total);
  const quoteMessage = `${vehicleCount} vehicle${vehicleCount === 1 ? '' : 's'} selected\n${vehicleDetailsSummary || allVehicleSummary}\nAppointment: ${appointmentLabel} · ${locationLabel}\n\nEstimated total: ${estimatedTotal}${priceBreakdown}`;
  if (messageEl) {
    messageEl.textContent = quoteMessage;
  }

  return true;
}

function sendAppointmentEmail() {
  const isValid = calculateQuote(true);
  if (!isValid) return;
  if (!validateAppointmentRequest()) return;

  const recipientEmail = 'davidhn19@hotmail.com';
  const customerName = document.getElementById('customerName')?.value?.trim() || 'Customer';
  const customerPhone = document.getElementById('customerPhone')?.value?.trim() || 'N/A';
  const customerAddress = document.getElementById('customerAddress')?.value?.trim() || 'N/A';
  const customerCity = document.getElementById('customerCity')?.value?.trim() || SHOP_LOCATION.city;
  const serviceLocation = document.getElementById('serviceLocation')?.value || 'shop';
  const appointmentDate = document.getElementById('appointmentDate')?.value || '';
  const appointmentTime = document.getElementById('appointmentTime')?.value || '';
  const summaryMessage = document.getElementById('customerMessage')?.textContent || '';

  const locationType = serviceLocation === 'mobile' ? 'MOBILE SERVICE (Go to customer location)' : 'SHOP APPOINTMENT (Customer coming to shop)';

  const subject = encodeURIComponent(`New Booking: ${customerName} - ${appointmentDate} at ${appointmentTime}`);
  const body = encodeURIComponent(
    `NEW DETAILING APPOINTMENT REQUEST\n` +
    `----------------------------------------\n` +
    `Type: ${locationType}\n` +
    `Date & Time: ${appointmentDate} at ${appointmentTime}\n\n` +
    `CUSTOMER DETAILS:\n` +
    `- Name: ${customerName}\n` +
    `- Phone: ${customerPhone}\n` +
    `- Address: ${customerAddress}, ${customerCity}\n\n` +
    `SUMMARY & SERVICE DETAILS:\n` +
    `${summaryMessage}\n\n` +
    `----------------------------------------`
  );

  window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

renderPricingGuide();
populateVehicleIdentityFields();
populateVehicleServiceFields();
setAppointmentDateMinimum();

document.getElementById('calculateBtn')?.addEventListener('click', sendAppointmentEmail);
document.getElementById('appointmentTime')?.addEventListener('input', handleAppointmentTimeChange);
document.getElementById('appointmentTime')?.addEventListener('change', handleAppointmentTimeChange);
document.getElementById('useDeviceLocation')?.addEventListener('click', useDeviceLocation);
document.getElementById('customerAddress')?.addEventListener('input', scheduleDrivingDistanceLookup);
document.getElementById('customerAddress')?.addEventListener('change', scheduleDrivingDistanceLookup);
document.getElementById('serviceLocation')?.addEventListener('change', calculateQuote);
document.getElementById('vehicleCount')?.addEventListener('change', () => {
  populateVehicleIdentityFields();
  populateVehicleServiceFields();
  calculateQuote();
});
document.getElementById('closeWin95Error')?.addEventListener('click', hideWin95Error);
document.getElementById('okWin95Error')?.addEventListener('click', hideWin95Error);

let selectionAudioContext;

function playErrorSound() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  selectionAudioContext ??= new AudioContext();
  if (selectionAudioContext.state === 'suspended') {
    selectionAudioContext.resume();
  }

  const oscillator = selectionAudioContext.createOscillator();
  const gain = selectionAudioContext.createGain();
  const now = selectionAudioContext.currentTime;

  oscillator.type = 'square';
  oscillator.frequency.setValueAtTime(220, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.06, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

  oscillator.connect(gain);
  gain.connect(selectionAudioContext.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.19);
}

function playSelectionSound() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  selectionAudioContext ??= new AudioContext();
  if (selectionAudioContext.state === 'suspended') {
    selectionAudioContext.resume();
  }

  const oscillator = selectionAudioContext.createOscillator();
  const gain = selectionAudioContext.createGain();
  const now = selectionAudioContext.currentTime;

  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(620, now);
  oscillator.frequency.exponentialRampToValueAtTime(860, now + 0.07);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.045, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);

  oscillator.connect(gain);
  gain.connect(selectionAudioContext.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.1);
}
