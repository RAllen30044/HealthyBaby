// import { useEffect, useState } from "react";

import "./responsive.css";


import { TimeInfoProvider } from "./assets/HomePage/TimeInfo/TimeInfoProvider";
import { AuthProvider } from "./assets/HealthyBabySite/LandingPage/authProvider";
import { ChildInfoProvider } from "./assets/HomePage/ChildPage/ChildInfoProvider";
import { HistoryIDComponentProvider } from "./HistoryProvider";
import { ActiveComponentProvider } from "./assets/HealthyBabySite/Header/ActiveComponentProvider";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HowToPage } from "./assets/HealthyBabySite/HowToPage/HowToPage";
import { LandingPage } from "./assets/HealthyBabySite/LandingPage/LandingPage";
import { SignUpPage } from "./assets/HealthyBabySite/ProfilePage/SignUpPage";

import { HomePage } from "./assets/HomePage/HomePage";
import { AddChildPage } from "./assets/HomePage/ChildPage/AddChildPage";
import { EditProfilePage } from "./assets/HealthyBabySite/ProfilePage/EditProfilePage";


function App() {
  return (
    <>
      <AuthProvider>
        <HistoryIDComponentProvider>
          <ActiveComponentProvider>
            <ChildInfoProvider>
              <TimeInfoProvider>
                
                <BrowserRouter>
                  <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/howTo" element={<HowToPage />} />
                    <Route path="/signUp" element={<SignUpPage />} />
                    <Route path="/home" element={<HomePage />} />
                    <Route path="/addChild" element={<AddChildPage />} />
                    <Route path="/editProfile" element={<EditProfilePage />} />
                  </Routes>
                </BrowserRouter>
              
                {/* <RouterProvider router={router} /> */}
                {/* <HealthyBabySite /> */}
              </TimeInfoProvider>
            </ChildInfoProvider>
          </ActiveComponentProvider>{" "}
        </HistoryIDComponentProvider>
      </AuthProvider>
    </>
  );
}
export default App;
