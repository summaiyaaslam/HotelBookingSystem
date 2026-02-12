import React from 'react';
import RoomDetail from '../components/AdminPanel/RoomInfo/Index';
import ViewRoomDetail from '../components/StaffPanel/ViewRooms/viewRoomdetails';
import UserRoomDetail from '../components/UserPanel/Room/Roomdetail';

export const Roomdetail = () => {
  return (
    <div>
      <RoomDetail />
    </div>
  );
};

export const ViewRoomDetails = () => {
  return (
    <div>
      <ViewRoomDetail />
    </div>
  );
};
export const UserPanelRoomDetail = () => {
  return (
    <div>
      <UserRoomDetail />
    </div>
  );
};
