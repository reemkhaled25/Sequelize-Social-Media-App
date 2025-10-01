import { Sequelize } from "sequelize";

export const sequelize = new Sequelize('sequelize', 'root', '', {
    host: 'localhost',
    port: '3307',
    dialect: 'mysql'
})

export const checkDBConnection = async () => {

    await sequelize.authenticate().then(() => {
        console.log(`DB authenticated`);

    }).catch(err => {
        console.error(`Failed to authenticate on DB`);
    })

}

export const syncDBConnection = async () => {

    await sequelize.sync({ alter: false, force: false }).then(() => {
        console.log(`DB sync`);

    }).catch(err => {
        console.error(`Failed to sync on DB`);
    })

}