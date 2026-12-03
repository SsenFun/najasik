import sys
t=open('/mnt/user-data/outputs/najasik.html').read()
new=open(sys.argv[1]).read() if len(sys.argv)>1 and sys.argv[1] else ''
i=t.rindex('})();')
t=t[:i]+new+'\nwindow.__E=function(s){return eval(s)};\n'+t[i:]
open('/mnt/user-data/outputs/prev.html','w').write(t)
