import React, { Component } from 'react';
import {connect} from 'react-redux';
import * as UsuariosActions from '../../actions/UsuariosActions';
import * as PublicacionesActions from '../../actions/PublicacionesActions';
import Spinner from '../General/Spinner';
import Fatal from '../General/Fatal';
import Comentarios from './Comentarios';

const { traerTodos: usuariosTraerTodos } = UsuariosActions;
const { 
  traerPorUsuario: publicacionesTraerPorUsuario, 
  abrirCerrar,
  traerComentarios
   } = PublicacionesActions;

class Publicaciones extends Component{

  async componentDidMount(){
    
    const {
      usuariosTraerTodos,
      publicacionesTraerPorUsuario,
      match: {params: {key}}
    } = this.props;
    if(!this.props.usuariosReducers.length){
     //destructure await this.props.usuariosTraerTodos();
     await usuariosTraerTodos();
    }

    if(this.props.usuariosReducers.error){
      return;
    }
    if(!('publicaciones_key' in this.props.usuariosReducers.usuarios[key])){
     //destructure this.props.publicacionesTraerPorUsuario(this.props.match.params.key);
     publicacionesTraerPorUsuario(key);
    }
   
  }

  ponerUsuario = () =>{
             const {usuariosReducers,
              match: {params: {key}}
            } = this.props;

            if(usuariosReducers.error){
              return <Fatal mensaje={usuariosReducers.error}/>
            }
            if(!usuariosReducers.usuarios.length || usuariosReducers.cargando){
                  return <Spinner />;
            }
            const nombre = usuariosReducers.usuarios[key].name;
            return(
              <h1>
                Publicaciones de nombre {nombre}
              </h1>
            );
  };
  ponerPublicaciones = () =>{

    const{
      usuariosReducers,
      usuariosReducers: {usuarios},
      publicacionesReducers,
      publicacionesReducers: {publicaciones},
      match: {params: {key}}
    } = this.props;

    if(!usuarios.length){
      return;
    }
    if(usuariosReducers.error){
      return;
    }
    if(publicacionesReducers.cargando){
      return <Spinner />;
    }
    if(publicacionesReducers.error){
      return <Fatal mensaje={publicacionesReducers.error}/>;
    }
    if(!publicaciones.length){
      return;
    }
    if(!('publicaciones_key' in usuarios[key])){
        return;
    }
    const {publicaciones_key} = usuarios[key];
    return this.mostrarInfo(
      publicaciones[publicaciones_key],
      publicaciones_key

    );
    
  };
  mostrarInfo = (publicaciones, pub_key)=>(

    publicaciones.map((publicacion, com_key) =>(
      <div 
      className='pub_titulo'
      key = {publicacion.id}
      onClick={ () => this.mostrarComentarios(pub_key, com_key, publicacion.comentarios)}
       >
        <h2>
          {publicacion.title}
        </h2>
        <h3>
          {publicacion.body}
        </h3>
        {
          (publicacion.abierto) ? <Comentarios comentarios={publicacion.comentarios} /> : '' 
        }
        {
         /* (publicacion.abierto) ? 'abierto' : 'cerrado' */
        }
      </div>
      )));
      mostrarComentarios = (pub_key, com_key, comentarios) =>{
        this.props.abrirCerrar(pub_key, com_key);

        if(!comentarios.length){
          this.props.traerComentarios(pub_key, com_key);
        }
      };

    render(){
      console.log(this.props);
        return(
        <div>
          
         {/* { this.props.match.params.key } */}
          {this.ponerUsuario()}
          {this.ponerPublicaciones()}
        </div>);

    }


}
const mapStateToProps = ({usuariosReducers, publicacionesReducers}) =>{
   return{
        usuariosReducers,
        publicacionesReducers
   };
};
const mapDispatchToProps = {
    usuariosTraerTodos,
    publicacionesTraerPorUsuario,
    abrirCerrar,
    traerComentarios
};
export default connect(mapStateToProps,mapDispatchToProps)(Publicaciones);