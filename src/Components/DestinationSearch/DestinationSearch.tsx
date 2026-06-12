import { InputAdornment, TextField } from "@mui/material";
import React, { useState } from "react";
import DestinationItem from "../DestinationItem/DestinationItem";

let initialData = [
  {
    id: 1,
    name: "New York",
    imgUrl:
      "https://media.istockphoto.com/id/538811669/photo/manhattan-panorama-with-its-skyscrapers-illuminated-at-dusk-new-york.jpg?s=2048x2048&w=is&k=20&c=A23Ek2HSVBj5nXFQ7zGdGdc8XtQF0tskm_G-_KPMmZ4=",
  },
  {
    id: 2,
    name: "Switzerland",
    imgUrl:
      "https://media.istockphoto.com/id/1406877422/photo/aerial-view-of-geneva-downtown-city-in-switzerland.jpg?s=2048x2048&w=is&k=20&c=BolA9h6A6x7Apv7kNPSixIdpPvK1stap6h_9skfzMVc=",
  },
  {
    id: 3,
    name: "Vizag",
    imgUrl:
      "https://media.istockphoto.com/id/1133211920/photo/hilly-road.jpg?s=2048x2048&w=is&k=20&c=-6ifHcl7Zon2oBo7FIdtz1jh8nNtesGDsudz2UwgNtw=",
  },
  {
    id: 4,
    name: "Hyderabad",
    imgUrl:
      "https://unsplash.com/photos/a-view-of-a-city-at-night-from-the-top-of-a-building-MdrJol8olLg",
  },
  {
    id: 5,
    name: "Mumbai",
    imgUrl:
      "https://unsplash.com/photos/a-view-of-a-city-at-night-from-the-top-of-a-building-MdrJol8olLg",
  },
  {
    id: 6,
    name: "Chennai",
    imgUrl:
      "https://unsplash.com/photos/a-view-of-a-city-at-night-from-the-top-of-a-building-MdrJol8olLg",
  },
  {
    id: 7,
    name: "Bengaluru",
    imgUrl:
      "https://unsplash.com/photos/a-view-of-a-city-at-night-from-the-top-of-a-building-MdrJol8olLg",
  },
  {
    id: 8,
    name: "Noida",
    imgUrl:
      "https://unsplash.com/photos/a-view-of-a-city-at-night-from-the-top-of-a-building-MdrJol8olLg",
  },
  {
    id: 9,
    name: "New Delhi",
    imgUrl:
      "https://unsplash.com/photos/a-view-of-a-city-at-night-from-the-top-of-a-building-MdrJol8olLg",
  },
  {
    id: 10,
    name: "Indore",
    imgUrl:
      "https://unsplash.com/photos/a-view-of-a-city-at-night-from-the-top-of-a-building-MdrJol8olLg",
  },
  {
    id: 11,
    name: "Jammu & Kashmir",
    imgUrl:
      "https://unsplash.com/photos/a-view-of-a-city-at-night-from-the-top-of-a-building-MdrJol8olLg",
  },
  {
    id: 12,
    name: "Sri Lanka",
    imgUrl:
      "https://unsplash.com/photos/a-view-of-a-city-at-night-from-the-top-of-a-building-MdrJol8olLg",
  },
];

interface DestinationData {
  id: number;
  name: string;
  imgUrl: string;
}
const DestinationSearch: React.FC = () => {
  const [value, setValue] = useState<string>("");
  const [data, setData] = useState<DestinationData[]>(initialData);

  const handleChangeValue = (event: any) => {
    setValue(event?.target?.value);
    let filteredData = data?.filter((info: DestinationData) =>
      info?.name?.toLowerCase().includes(event?.target?.value),
    );
    setData(value ? filteredData : initialData);
  };

  console.log(data, "data");
  return (
    <div className="bg-white flex flex-col justify-center items-center gap-4 p-20 shadow rounded-md">
      <h1 className="text-5xl text-[#000000] font-semibold">
        Destination Search
      </h1>
      <TextField
        value={value}
        className="bg-[#f1f5f9]"
        onChange={handleChangeValue}
        placeholder="Search destination here..."
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/destinations-search-icon-img.png"
                  alt="search_icon"
                />
              </InputAdornment>
            ),
          },
        }}
      />
      <div className="w-full flex flex-row gap-[5%] items-start flex-wrap">
        {data?.map((info: DestinationData) => {
          return (
            <div key={info?.id} className="w-[20%] mb-3">
              <DestinationItem item={info} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DestinationSearch;
