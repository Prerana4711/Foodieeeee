export function filterData(search,allRestaurants){
    const filterdata=allRestaurants?.filter((restaurants)=>restaurants?.info?.name.toLowerCase().includes(search.toLowerCase()));
    console.log(filterdata);
    return filterdata;
    }