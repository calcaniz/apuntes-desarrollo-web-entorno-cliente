import json,base64
def variantes():
    d=json.load(open(__file__.rsplit("/",1)[0]+"/fw-img.txt"))
    dec={k:base64.b64decode(v.split(",",1)[1]).decode() for k,v in d.items()}
    V={"jazz":("mediterranea","FESTIVAL","MEDITERRÁNEA","JAZZ","AL PORT"),
       "granfondo":("medusa","ELECTRONIC MUSIC","MEDUSA","CICLISMO","GRAN FONDO"),
       "jornadas":("medusa","ELECTRONIC MUSIC","MEDUSA","TECNOLOGÍA","JORNADAS WEB"),
       "teatre":("teatro","TEATRE A LA FRESCA","NITS AL CASTELL","ARTS DE CARRER","TEATRE AL CARRER"),
       "carrera":("mediterranea","FESTIVAL","MEDITERRÁNEA","DEPORTE","CARRERA NOCTURNA")}
    out=dict(d)
    for k,(base,a1,a2,b1,b2) in V.items():
        s=dec[base]; assert a1 in s and a2 in s
        s=s.replace(">\r\n    "+a1+"\r\n",">\r\n    "+b1+"\r\n").replace(">\r\n    "+a2+"\r\n",">\r\n    "+b2+"\r\n")
        out[k]="data:image/svg+xml;base64,"+base64.b64encode(s.encode()).decode()
    return out
