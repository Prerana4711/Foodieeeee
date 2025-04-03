import React from 'react'

class ProfileClass extends React.Component{
    constructor(props){
        super(props);
        this.state= {
            userInfo:{
              name:"",
              location:"",
              bio:" ",
            },
          };
    console.log("constructon-child")
    }
    componentDidMount(){
   
        console.log("compdidmount-child")
    }
    componentDidUpdate(){
        console.log("compdidupdate-child")
    }
    componentWillUnmount(){
        console.log("componentwillunmoint-child")
    }
render(){
    console.log("render-child")
   
    return(<>
   
  

   
       
       

        </>
    )
}

}
export default ProfileClass;