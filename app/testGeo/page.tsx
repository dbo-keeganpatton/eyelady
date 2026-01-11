"use client"
import React, { useState } from "react";

export default function TestGeolocation() {
  const [userLocation, setUserLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [message, setMessage] = useState<string>("");
  const [messageType, setMessageType] = useState<"success" | "error" | "info" | "">("");

  const getUserLocation = () => {
    setMessage(""); // Clear previous messages
    setMessageType("");

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ latitude, longitude });
          setMessage("Location retrieved successfully!");
          setMessageType("success");
        },
        (error) => {
          console.error("Error get user location: ", error);
          setMessage(`Error: ${error.message}`);
          setMessageType("error");
        }
      );
    } else {
      const errorMsg = "Geolocation is not supported by this browser";
      console.log(errorMsg);
      setMessage(errorMsg);
      setMessageType("error");
    }
  };

  return (
    <>
      <h1>Geolocation App</h1>

      {/* create a button that is mapped to the function which retrieves the users location */}
      <button onClick={getUserLocation}>Get User Location</button>

      {/* Display outcome message */}
      {message && (
        <div style={{
          padding: "10px",
          marginTop: "10px",
          borderRadius: "4px",
          backgroundColor: messageType === "success" ? "#d4edda" : "#f8d7da",
          color: messageType === "success" ? "#155724" : "#721c24",
          border: `1px solid ${messageType === "success" ? "#c3e6cb" : "#f5c6cb"}`
        }}>
          {message}
        </div>
      )}

      {/* if the user location variable has a value, print the users location */}
      {userLocation && (
        <div>
          <h2>User Location</h2>
          <p>Latitude: {userLocation.latitude}</p>
          <p>Longitude: {userLocation.longitude}</p>
        </div>
      )}
    </>
  );
}
