import { useRouteError } from "react-router-dom";
function Error() {
  const {status, statusText}= useRouteError();
  return (<>
  <h1>Oops!!!</h1>
  <h2>somthing is wrong</h2>
  <h2>{`${status} : ${statusText}`}</h2>
  </>
  )
}
export default Error