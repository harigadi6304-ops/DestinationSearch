import React from "react";

interface PropsData {
  item: {
    id: number;
    name: string;
    imgUrl: string;
  };
}
const DestinationItem: React.FC<PropsData> = ({ item }) => {
  return (
    <div className="w-full">
      <img src={item?.imgUrl} alt={item?.name} className="w-full" />
      <h1>{item?.name}</h1>
    </div>
  );
};

export default DestinationItem;
