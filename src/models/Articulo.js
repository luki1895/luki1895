module.exports = (sequelize, DataTypes) => {
    const Articulo = sequelize.define('Articulo', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombre: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        descripcion: {
            type: DataTypes.TEXT('long'),
            allowNull: true
        },
        precio: {
            type: DataTypes.DOUBLE,
            allowNull: false
        },
        cantidad: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        }
    }, {
        tableName: 'articulos',
        timestamps: false
    });

    return Articulo;
};
