//Con esto objeto le decimos a nest carga este archivo para validar las variables de entorno
export const AppConfiguration = () => ({
    environment:  process.env.NODE_ENV || 'dev',
    port: process.env.PORT || 3000,
    database:{
        host: process.env.POSTGRES_HOST,
        port: process.env.POSTGRES_PORT,
        username: process.env.POSTGRES_USERNAME,
        password:process.env.POSTGRES_PASSWORD,
        db:process.env.POSTGRES_DB
    }
    // mongodb: process.env.MONGODB,
    // port: process.env.PORT || 3002,
    // defaultLimit: process.env.DEFAULT_LIMIT || 7
})

const ejemplo = ()  => {
    return {

    }
}
//De esta manera retorno un objeto como estoy haciendo en AppConfiguration