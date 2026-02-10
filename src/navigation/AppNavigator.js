import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

import AuthNavigator from "./AuthNavigator";
import MainTabNavigator from "./MainTabNavigator";

export default function AppNavigator() {

  const { user, loading } = useContext(AuthContext);

  if (loading) return null;

  return user ? <MainTabNavigator /> : <AuthNavigator />;
}




