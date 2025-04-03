export const Image_url = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/";
export const Sapi="https://www.swiggy.com/dapi/restaurants/list/v5?lat=21.18880&lng=72.82930&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";
export const sapi="/dapi/restaurants/list/v5?lat=21.18880&lng=72.82930&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
export const Sapirestaurant="https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=21.99740&lng=79.00110&restaurantId="
export const restaurant_List=[
    {
        "info": {
            "id": "841660",
            "name": "Domino's Pizza",
            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2024/10/24/2f4d5518-9ecb-4a9c-8796-dc11e753a4ca_841660.JPG",
            "locality": "UDHANA DARWAZA",
            "areaName": "SHHLOK BUSINESS CENTRE",
            "costForTwo": "₹400 for two",
            "cuisines": [
                "Pizzas",
                "Italian",
                "Pastas",
                "Desserts"
            ],
            "avgRating": 4.1,
            "veg": true,
            "parentId": "2456",
            "avgRatingString": "4.1",
            "totalRatingsString": "191",
            "sla": {
                "deliveryTime": 25,
                "lastMileTravel": 2,
                "serviceability": "SERVICEABLE",
                "slaString": "20-25 mins",
                "lastMileTravelString": "2.0 km",
                "iconType": "ICON_TYPE_EMPTY"
            },
            "availability": {
                "nextCloseTime": "2024-10-26 01:55:00",
                "opened": true
            },
            "badges": {
                "imageBadges": [
                    {
                        "imageId": "Green%20Dot%20Awards/Best%20In%20Veg%20Pizza.png",
                        "description": "Delivery!"
                    },
                    {
                        "imageId": "Rxawards/_CATEGORY-Pizza.png",
                        "description": "Delivery!"
                    }
                ]
            },
            "isOpen": true,
            "type": "F",
            "badgesV2": {
                "entityBadges": {
                    "imageBased": {
                        "badgeObject": [
                            {
                                "attributes": {
                                    "description": "Delivery!",
                                    "imageId": "Green%20Dot%20Awards/Best%20In%20Veg%20Pizza.png"
                                }
                            },
                            {
                                "attributes": {
                                    "description": "Delivery!",
                                    "imageId": "Rxawards/_CATEGORY-Pizza.png"
                                }
                            }
                        ]
                    },
                    "textBased": {},
                    "textExtendedBadges": {}
                }
            },
            "aggregatedDiscountInfoV3": {
                "header": "₹125 OFF",
                "subHeader": "ABOVE ₹1199",
                "discountTag": "FLAT DEAL"
            },
            "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                    "lottie": {},
                    "video": {}
                }
            },
            "reviewsSummary": {},
            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
            "restaurantOfferPresentationInfo": {},
            "externalRatings": {
                "aggregatedRating": {
                    "rating": "--"
                }
            },
            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
        },
        "analytics": {
            "context": "seo-data-748dfb32-9bdf-4468-b3c2-c312d1dce442"
        },
        "cta": {
            "link": "https://www.swiggy.com/city/surat/dominos-pizza-udhana-darwaza-shhlok-business-centre-rest841660",
            "type": "WEBLINK"
        }
    }
]

/*{Restaurant?.cards[0]?.card?.card?.text}
  <div className= "RestaurantCard p-2 m-2 rounded-md h-80 w-56  shadow-2xl hover:text-xl hover:h-96 hover:w-64 transition-all duration-1000   bg-yellow-200  text-center" >
      <img className="restcard rounded-lg h-32 w-56 hover:h-36 hover:w-60 duration-1000  " src={Image_url+restaurant?.cards[2]?.card?.card?.info?.cloudinaryImageId}/>
      <h1 className="font-bold text-xl">{restaurant?.cards[2]?.card?.card?.info?.name}</h1>
      <div className="shadow-2xl m-2 p-2 rounded-md bg-yellow-300">
      <h3 className="text-2xl">{restaurant?.cards[2]?.card?.card?.info?.avgRating} Stars</h3>
      <h3>{restaurant?.cards[2]?.card?.card?.info?.cuisines?.join(", ")} Stars</h3>
      </div> */