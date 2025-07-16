
export interface Hall {
  hallId: string;
  buildingId: string;
  buildingName: string;
  hallName: string;
}

export interface Reservation {
  reservationID: string;
  reservationType: number;
  date: string;
  startTime: string;
  endTime: string;
  examType: string;
  campusType: string;
  hallsList: Hall[];
  buildingName: string;
  hallName: string;
  numOfStu: number;
  userID: string;
}

export interface GroupedHalls {
  buildingName: string;
  halls: string[];
}