import axios from "axios";

export async function conectarApiObtenerUsuarios(){
const respuesta = await axios.get("https://reqres.in/api/users?page=2");
return respuesta.data= data;
}