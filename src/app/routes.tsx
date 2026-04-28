import { createBrowserRouter } from "react-router";
import Layout from "./Layout";
import Discover from "./pages/Discover";
import Itinerary from "./pages/Itinerary";
import AIAssistant from "./pages/AIAssistant";
import ParsedRoute from "./pages/ParsedRoute";
import Nearby from "./pages/Nearby";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import ShanxiTour from "./pages/ShanxiTour";
import ShanxiItineraryDetail from "./pages/ShanxiItineraryDetail";
import ShenzhenItineraryDetail from "./pages/ShenzhenItineraryDetail";
import Earnings from "./pages/Earnings";
import Topics from "./pages/Topics";
import TravelogueDetail from "./pages/TravelogueDetail";
import Search from "./pages/Search";
import ImagePreview from "./pages/ImagePreview";
import CheckInEdit from "./pages/CheckInEdit";
import SavedPlaces from "./pages/SavedPlaces";
import SavedCityPlaces from "./pages/SavedCityPlaces";
import FootprintsMap from "./pages/FootprintsMap";
import RegionPhotos from "./pages/RegionPhotos";
import AddToItinerary from "./pages/AddToItinerary";
import SaveTraveloguePlaces from "./pages/SaveTraveloguePlaces";
import ItinerarySettings from "./pages/ItinerarySettings";
import MemberManagement from "./pages/MemberManagement";
import WeChatSelectFriend from "./pages/WeChatSelectFriend";
import HelpCenter from "./pages/HelpCenter";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Discover },
      { path: "itinerary", Component: Itinerary },
      { path: "ai", Component: AIAssistant },
      { path: "parsed-route", Component: ParsedRoute },
      { path: "nearby", Component: Nearby },
      { path: "profile", Component: Profile },
    ],
  },
  {
    path: "/edit-profile",
    Component: EditProfile,
  },
  {
    path: "/shanxi-tour",
    Component: ShanxiTour,
  },
  {
    path: "/shanxi-itinerary",
    Component: ShanxiItineraryDetail,
  },
  {
    path: "/shenzhen-itinerary",
    Component: ShenzhenItineraryDetail,
  },
  {
    path: "/earnings",
    Component: Earnings,
  },
  {
    path: "/topics",
    Component: Topics,
  },
  {
    path: "/travelogue",
    Component: TravelogueDetail,
  },
  {
    path: "/search",
    Component: Search,
  },
  {
    path: "/image-preview",
    Component: ImagePreview,
  },
  {
    path: "/checkin-edit",
    Component: CheckInEdit,
  },
  {
    path: "/saved-places",
    Component: SavedPlaces,
  },
  {
    path: "/saved-places/:cityId",
    Component: SavedCityPlaces,
  },
  {
    path: "/footprints",
    Component: FootprintsMap,
  },
  {
    path: "/footprints/:regionId",
    Component: RegionPhotos,
  },
  {
    path: "/add-to-itinerary/:id",
    Component: AddToItinerary,
  },
  {
    path: "/save-places/:id",
    Component: SaveTraveloguePlaces,
  },
  {
    path: "/itinerary-settings",
    Component: ItinerarySettings,
  },
  {
    path: "/member-management",
    Component: MemberManagement,
  },
  {
    path: "/wechat-select-friend",
    Component: WeChatSelectFriend,
  },
  {
    path: "/help-center",
    Component: HelpCenter,
  }
]);