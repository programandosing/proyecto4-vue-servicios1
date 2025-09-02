<script setup>
//importar
import { ref, onMounted } from "vue";
import {obtenerPublicaciones} from "./services/publicacion.service";
//ejemplo 2 con axios usuarios
import {conectarApiObtenerUsuarios} from "./services/usuario.service";
//ejemplo 3 con axios openAi
import { ConectarConOpenAi } from "./services/openia.service";


//declarar variables reactivas
  const publicaciones = ref([]);
  const usuarios = ref([]);
  const respuestaIA = ref("");
  const preguntaInput = ref("Hola");

  //lo primero que se ejecuta es onMounted a esas funciones

  onMounted(()=>{
    listaPublicaciones();
    listarUsuarios();
    generarRespuesta()
    
  })
  //funcion para listar publicaciones
  async function listaPublicaciones() {
    publicaciones.value = await obtenerPublicaciones();
  }
  //funcion para listar usuarios
  async function listarUsuarios() {
   usuarios.value = await conectarApiObtenerUsuarios(); 
  }

  //funcion para openAi
  async function generarRespuesta() {
    respuestaIA.value= await ConectarConOpenAi(preguntaInput.value) //pregunta es para la caja donde vamos preguntar
  }

</script>
<template>
  <input type="text" v-model="preguntaInput">
  <button @click="generarRespuesta()">Preguntar</button>
  <br>
  <div>
    <p>{{ respuestaIA }}</p>
  </div>
  <hr>
  {{ usuarios }}
  <div>
    <table border="1">
      <thead>
        <tr>
          <th>TITULO</th>
          <th>IMAGEN</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="publi in publicaciones">
          <td>{{publi.title }}</td>
          <td>
            <img :src="publi.cover_image" width="130px">
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template> 
