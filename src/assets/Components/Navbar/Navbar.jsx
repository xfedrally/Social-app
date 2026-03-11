import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
  NavbarMenuItem,
  NavbarMenu,
  NavbarMenuToggle,
} from "@heroui/react";
import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthConText/AuthConText";

export default function MyNavbar() {
  const loginMenu = ["Home", "Log out"];
  const unloginMenu = ["Login", "Register"];
  const { Token, setToken } = useContext(AuthContext);
  const navigate=useNavigate()

  function logOut(){
    localStorage.removeItem("userToken")
    setToken(null)
    navigate("/login")
  }

  return (
    <Navbar>
      <NavbarContent className="sm:hidden" justify="start">
        <NavbarMenuToggle />
      </NavbarContent>
      <NavbarBrand>
        <Link className="font-bold text-inherit" to="/">
          FaceLook
        </Link>
      </NavbarBrand>
      <NavbarContent as="div" justify="end">
        <NavbarContent className="hidden sm:flex gap-4" justify="end">
          {Token !== null && (
            <NavbarItem>
              <Link color="foreground" to="/">
                Home
              </Link>
            </NavbarItem>
          )}

          {Token == null && (
            <NavbarItem>
              <Link aria-current="page" color="secondary" to="/login">
                Login
              </Link>
            </NavbarItem>
          )}

          {Token == null && (
            <NavbarItem>
              <Link color="foreground" to="/register">
                Register
              </Link>
            </NavbarItem>
          )}
        </NavbarContent>

        {localStorage.getItem("userToken")&&<Dropdown placement="bottom-end">
          <DropdownTrigger className="cursor-pointer">
            <Avatar
              isBordered
              as="button"
              className="transition-transform"
              color="secondary"
              name="Jason Hughes"
              size="sm"
              src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
            />
          </DropdownTrigger>
          <DropdownMenu aria-label="Profile Actions" variant="flat">
            <DropdownItem key="profile" color="warning">
              <Link to="/profile" className="block w-full">
                Profile
              </Link>
            </DropdownItem>
            <DropdownItem key="logout" color="danger">
              <button onClick={()=>logOut()} className="text-start cursor-pointer block w-full">Log Out</button>
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>}
      </NavbarContent>
      <NavbarMenu>
        {Token
          ? loginMenu.map((item, index) => (
              <NavbarMenuItem key={`${item}-${index}`}>
                <Link
                onClick={item === "Log out"&& function(){logOut()}}
                  className="w-full"
                  color={
                    index === 2
                      ? "warning"
                      : index === loginMenu.length - 1
                        ? "danger"
                        : "foreground"
                  }
                  to={`/${item === "Log out"? "login":item}`}
                  size="lg"
                >
                  {item}
                </Link>
              </NavbarMenuItem>
            ))
          : unloginMenu.map((item, index) => (
              <NavbarMenuItem key={`${item}-${index}`}>
                <Link
                  className="w-full"
                  color={
                    index === 2
                      ? "warning"
                      : index === unloginMenu.length - 1
                        ? "danger"
                        : "foreground"
                  }
                  to={`/${item}`}
                  size="lg"
                >
                  {item}
                </Link>
              </NavbarMenuItem>
            ))}
      </NavbarMenu>
    </Navbar>
  );
}
