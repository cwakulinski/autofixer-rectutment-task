export const vehicle = {
  model: 'Honda Accord',
  registration: 'WX 4821K',
  odometerKm: 148420,
};

export const oilChange = {
  title: 'Wymiana oleju',
  remainingKm: 580,
};

export const deadlines = [
  {
    id: 'inspection',
    title: 'Badanie techniczne',
    date: '2027-01-18',
  },
  {
    id: 'insurance',
    title: 'Odnowienie OC',
    date: '2027-02-09',
  },
] as const;
