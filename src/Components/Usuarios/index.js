import React,{Component} from 'react';
import {connect} from 'react-redux';
import Spinner from '../General/Spinner';
import Fatal from '../General/Fatal';
import Tabla from './Tabla';

//import * as UsuariosActions from '../../actions/UsuariosActions';
import {traerTodos} from '../../actions/UsuariosActions';
//const App = () =>{
  class Usuarios extends Component{
    
    /*constructor(){
        super();
        this.state ={
          usuarios : []
        }
    } */
    componentDidMount(){
    //  const respuesta = await axios.get('https://jsonplaceholder.typicode.com/users');
    //  this.setState({
      // usuarios: [],

     // usuarios: respuesta.data
     // })
     if(!this.props.usuarios.length){
      this.props.traerTodos();
     }
    }
    ponerContenido = () =>{

      if(this.props.cargando){
        return <Spinner />;
      }
      if(this.props.error){
        return <Fatal mensaje={this.props.error}/>;
      }
      return <Tabla />;
      
      }
      
    

    
 /* ponerFilas = () =>[
    <tr>
    <td>
      Gary
    </td>
    <td>
      gary@low.com
    </td>
    <td>
      gary.com
    </td>
  </tr>,
    <tr>
    <td>
      rodolfo
    </td>
    <td>
      rodolfo@saldivar.com
    </td>
    <td>
      rodolfo.com
    </td>
</tr> 
  ];
  */

  render(){
    //console.log(this.props.cargando);
    //console.log(this.props.error);
    return(
      <div >
        <h1>Usuarios</h1>
          {this.ponerContenido()}
  </div>
    );
  }
  
  }
  const mapStateToProps = (reducers) =>{
    return reducers.usuariosReducers;
  }

export default connect(mapStateToProps,{traerTodos})(Usuarios);