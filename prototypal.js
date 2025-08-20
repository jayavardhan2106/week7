class fname{
    constructor(fname,frollno){
        this.fname=fname;
        this.frollno=frollno;
    }
}
class fname2 extends fname{
    constructor(fname,frollno){
        super(fname,frollno);
    }
}
var a=new fname2("JD",6717);
document.writeln("ROLLNO:"+a.frollno)
document.writeln("NAME:"+a.fname)