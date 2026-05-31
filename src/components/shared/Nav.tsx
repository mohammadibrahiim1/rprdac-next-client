"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  LogOut,
  User,
  Bell,
  BookOpen,
  ShoppingCart,
  SearchCheck,
  MapPin,
  ClipboardCheck,
  Notebook,
  Info,
  LayoutDashboard,
} from "lucide-react";
// import { clearUser } from "@/redux/features/auth/authSlice";
// import { RootState } from "@/redux/store/store";
// import { useLogoutMutation } from "@/redux/services/authApi";
import { useRouter } from "next/navigation";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuLink,
  // NavigationMenuContent,
  // NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";

export const navLinks = [
  { title: "Check Status", href: "/checkstatus", icon: SearchCheck },
  { title: "Buy Books", href: "/books", icon: BookOpen },
  { title: "Track Order", href: "/trackorder", icon: MapPin },
  { title: "Result Corner", href: "/result", icon: ClipboardCheck },
  { title: "Solution Corner", href: "/solution", icon: Notebook },
  { title: "About Us", href: "/about", icon: Info },
  { title: "Notifications", href: "/notification", icon: Bell },
  { title: "Cart", href: "/cart", icon: ShoppingCart },
];

export default function Nav() {
  const router = useRouter();
  // const dispatch = useDispatch();
  // const user = useSelector((state: RootState) => state.auth.user);

  const user = "Ibrahim";

  // const [logout] = useLogoutMutation();

  const handleLogout = async () => {
    // await logout();
    // dispatch(clearUser());
    router.push("/login");
  };

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        {/* LEFT — LOGO */}
        <Link href="/" className="flex items-center">
          <Image
            src="/log-rpr.png"
            alt="rpr logo"
            width={60}
            height={60}
            className="object-contain"
          />
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-6">
          <NavigationMenu>
            <NavigationMenuList>
              {navLinks?.map((item) => {
                const Icon = item?.icon; // icon only for notification & cart
                const showIcon =
                  item?.title === "Notifications" || item?.title === "Cart";
                return (
                  <NavigationMenuItem key={item.title}>
                    <NavigationMenuLink
                      className="px-3 py-1.5 text-sm hover:text-blue-600"
                      asChild
                    >
                      <Link href={item?.href}>
                        {/* Only show icon for Notifications & Cart */}
                        {showIcon ? (
                          <Icon className="w-5 h-5" />
                        ) : (
                          <span>{item?.title}</span>
                        )}
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                );
              })}

              {/* USER MENU DESKTOP */}
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger className="font-medium">
                    {/* {user?.name} */} Ebrahim
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem asChild>
                      <Link
                        href="/dashboard"
                        className="flex items-center gap-2"
                      >
                        <LayoutDashboard size={18} /> My Dashboard
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/profile" className="flex items-center gap-2">
                        <User size={18} /> My Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="text-red-600 flex items-center gap-2 cursor-pointer"
                    >
                      <LogOut size={18} /> Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button asChild>
                  <Link href="/login">Login</Link>
                </Button>
              )}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* MOBILE RIGHT SIDE */}
        <div className="flex md:hidden items-center gap-3">
          {/* USER / LOGIN */}
          {user ? (
            <span className="font-medium">{user}</span>
          ) : (
            <Link
              href="/login"
              className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm"
            >
              Login
            </Link>
          )}

          {/* MOBILE DROPDOWN MENU */}
          <DropdownMenu>
            <DropdownMenuTrigger className="p-2 border rounded-md">
              <Menu size={20} />
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-56">
              {navLinks.map((item) => (
                <DropdownMenuItem key={item.title} asChild>
                  <Link href={item.href} className="flex items-center gap-2">
                    {item.title}
                  </Link>
                </DropdownMenuItem>
              ))}

              {user && (
                <>
                  <DropdownMenuSeparator />

                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="flex items-center gap-2">
                      <User size={18} /> Dashboard
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="flex items-center gap-2">
                      <User size={18} /> My Profile
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="text-red-600 flex items-center gap-2 cursor-pointer"
                  >
                    <LogOut size={18} /> Logout
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
