import React from 'react'
import { BrowserRouter } from "react-router";
import { Routes, Route } from "react-router";
import Welcome from './Component/Welcome'
import Signin from './Component/Signin'
import CreateAccount from './Component/CreateAccount'
import AccountSetting from './Component/AccountSetting'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/account-setting" element={<AccountSetting />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App