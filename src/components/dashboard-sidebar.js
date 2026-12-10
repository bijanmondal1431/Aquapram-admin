import { useEffect } from "react";
import NextLink from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import PropTypes from "prop-types";
import { Box, Button, Divider, Drawer, Typography, useMediaQuery } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { ChartBar as ChartBarIcon } from "../icons/chart-bar";
import { Cog as CogIcon } from "../icons/cog";
import { Lock as LockIcon } from "../icons/lock";
import { Selector as SelectorIcon } from "../icons/selector";
import { ShoppingBag as ShoppingBagIcon } from "../icons/shopping-bag";
import { User as UserIcon } from "../icons/user";
import { UserAdd as UserAddIcon } from "../icons/user-add";
import { Users as UsersIcon } from "../icons/users";
import { XCircle as XCircleIcon } from "../icons/x-circle";
import Logo from "../image/logo.png";
import { NavItem } from "./nav-item";

//icons
import RssFeedIcon from "@mui/icons-material/RssFeed";
import NewspaperIcon from "@mui/icons-material/Newspaper";
import CategoryIcon from "@mui/icons-material/Category";
import PersonAddAltIcon from "@mui/icons-material/PersonAddAlt";
import PeopleIcon from "@mui/icons-material/People";
import DisplaySettingsOutlinedIcon from "@mui/icons-material/DisplaySettingsOutlined";
import DatasetOutlinedIcon from "@mui/icons-material/DatasetOutlined";
import MarkEmailUnreadOutlinedIcon from "@mui/icons-material/MarkEmailUnreadOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import DnsOutlinedIcon from "@mui/icons-material/DnsOutlined";
import ApiIcon from "@mui/icons-material/Api";
const items = [
  {
    href: "/",
    icon: <DisplaySettingsOutlinedIcon fontSize="small" />,
    title: "Dashboard",
  },
  {
    href: "/category",
    icon: <DnsOutlinedIcon fontSize="small" />,
    title: "Product Category",
    subMenu: [
      {
        href: "/category/main-category",
        icon: <DatasetOutlinedIcon fontSize="small" />,
        title: "Main Category",
      },
      {
        href: "/category/sub-category",
        icon: <DatasetOutlinedIcon fontSize="small" />,
        title: "Sub Category",
      },
      // {
      //   href: "/category/series",
      //   icon: <CategoryIcon fontSize="small" />,
      //   title: "Series",
      // },
    ],
  },
  {
    href: "/product",
    icon: <Inventory2OutlinedIcon fontSize="small" />,
    title: "Product",
    subMenu: [
      {
        href: "/product/product-add",
        icon: <ApiIcon fontSize="small" />,
        title: "Add Product",
      },
      {
        href: "/product/product-list",
        icon: <ApiIcon fontSize="small" />,
        title: "Product List",
      },
    ],
  },
  {
    href: "/blogs",
    icon: <RssFeedIcon fontSize="small" />,
    title: "Blogs",
    subMenu: [
      // {
      //   href: "/blog-category-details",
      //   icon: <CategoryIcon fontSize="small" />,
      //   title: "Category",
      // },
      {
        href: "/blogs/blog-post",
        icon: <NewspaperIcon fontSize="small" />,
        title: "Post Blog",
      },
      {
        href: "/blogs/blogs-list",
        icon: <NewspaperIcon fontSize="small" />,
        title: "Blog List",
      },
    ],
  },
  // {
  //   href: "/vedios",
  //   icon: <RssFeedIcon fontSize="small" />,
  //   title: "Videos",
  //   subMenu: [
  //     {
  //       href: "/videos/video-post",
  //       icon: <NewspaperIcon fontSize="small" />,
  //       title: "Post Videos",
  //     },
  //     {
  //       href: "/videos/video-list",
  //       icon: <NewspaperIcon fontSize="small" />,
  //       title: "Videos List",
  //     },
  //   ],
  // },
  // {
  //   href: "/brochure",
  //   icon: <RssFeedIcon fontSize="small" />,
  //   title: "Brochure",
  //   subMenu: [
  //     {
  //       href: "/brochure/brochure-post",
  //       icon: <NewspaperIcon fontSize="small" />,
  //       title: "Post Brochure",
  //     },
  //     {
  //       href: "/brochure/brochure-list",
  //       icon: <NewspaperIcon fontSize="small" />,
  //       title: "Brochure List",
  //     },
  //   ],
  // },
  // {
  //   href: "/news",
  //   icon: <RssFeedIcon fontSize="small" />,
  //   title: "News",
  //   subMenu: [
  //     {
  //       href: "/news/news-post",
  //       icon: <NewspaperIcon fontSize="small" />,
  //       title: "Post News",
  //     },
  //     {
  //       href: "/news/news-list",
  //       icon: <NewspaperIcon fontSize="small" />,
  //       title: "News list",
  //     },
  //   ],
  // },
  // {
  //   href: "/investor",
  //   icon: <RssFeedIcon fontSize="small" />,
  //   title: "Investor",
  //   subMenu: [
  //     {
  //       href: "/investor/investor-post",
  //       icon: <NewspaperIcon fontSize="small" />,
  //       title: "Upload Document",
  //     },
  //     {
  //       href: "/investor/investor-list",
  //       icon: <NewspaperIcon fontSize="small" />,
  //       title: "Document list",
  //     },
  //   ],
  // }
  {
    href: "/enquires",
    icon: <MarkEmailUnreadOutlinedIcon fontSize="small" />,
    title: "Enquiries",
  },
  {
    href: "/register",
    icon: <PersonAddAltIcon fontSize="small" />,
    title: "Register",
  },
  {
    href: "/users/user-list",
    icon: <PeopleIcon fontSize="small" />,
    title: "Users",
  },
];

export const DashboardSidebar = (props) => {
  const { open, onClose } = props;
  const router = useRouter();
  const lgUp = useMediaQuery((theme) => theme.breakpoints.up("lg"), {
    defaultMatches: true,
    noSsr: false,
  });

  useEffect(
    () => {
      if (!router.isReady) {
        return;
      }

      if (open) {
        onClose?.();
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [router.asPath]
  );

  const content = (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        <div>
          <Box sx={{ p: 3 }}>
            <NextLink href="/" passHref>
              <Image src={Logo} className="img-fluid" />
            </NextLink>
          </Box>
          {/* <Box sx={{ px: 2 }}>
            <Box
              sx={{
                alignItems: "center",
                backgroundColor: "rgba(255, 255, 255, 0.04)",
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                px: 3,
                py: "11px",
                borderRadius: 1,
              }}
            >
              <div>
                <Typography color="inherit" variant="subtitle1">
                  RAHEE
                </Typography>
                <Typography color="neutral.400" variant="body2">
                  Your Admin Panel
                </Typography>
              </div>
            </Box>
          </Box> */}
        </div>
        <Divider
          sx={{
            borderColor: "#2D3748",
            my: 2,
          }}
        />
        <Box sx={{ flexGrow: 1 }}>
          {items.map((item) => (
            <NavItem
              key={item.title}
              icon={item.icon}
              href={item.href}
              title={item.title}
              subMenu={item.subMenu}
            />
          ))}
        </Box>
        <Divider sx={{ borderColor: "#2D3748" }} />
      </Box>
    </>
  );

  if (lgUp) {
    return (
      <Drawer
        anchor="left"
        open
        PaperProps={{
          sx: {
            backgroundColor: "neutral.900",
            // backgroundColor: "#e8f0f1",
            color: "#FFFFFF",
            width: 280,
          },
        }}
        variant="permanent"
      >
        {content}
      </Drawer>
    );
  }

  return (
    <Drawer
      anchor="left"
      onClose={onClose}
      open={open}
      PaperProps={{
        sx: {
          backgroundColor: "neutral.900",
          color: "#FFFFFF",
          width: 280,
        },
      }}
      sx={{ zIndex: (theme) => theme.zIndex.appBar + 100 }}
      variant="temporary"
    >
      {content}
    </Drawer>
  );
};

DashboardSidebar.propTypes = {
  onClose: PropTypes.func,
  open: PropTypes.bool,
};
