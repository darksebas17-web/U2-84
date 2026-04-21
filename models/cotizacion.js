class cotizacion{
    constructor(folio,descripcion,porPagoInicial,Plazos,Precio){
    this.folio = folio;
    this.descripcion = descripcion;
    this.porPagoInicial = porPagoInicial;
    this.Plazos = Plazos;
    this.Precio = Precio;

}
 //metodos 
 calcularPagoInicial(){
    return this.Precio * (this.porPagoInicial / 100);
 }
 calcularTotalFin(){
    return this.Precio - this.calcularPagoInicial();
 }
 calcularPagoMensual(){
    return this.calcularTotalFin() / this.Plazos;
 }
}
export default cotizacion