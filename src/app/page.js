import Image from "next/image";
import { Login } from "./Login";
import * as React from "react";

export default async function LoginPage({ searchParams }) {
  const { magicLink } = await searchParams;
  console.log("magicLink", magicLink);
  const isPasswordLogin = magicLink === "no";
  return <Login isPasswordLogin={isPasswordLogin} />;
}
