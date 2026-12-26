# Cut a 2x2 grid image into 4 panels along its white gutters, upscale each to 1080x1080.
import cv2,numpy as np,sys,glob,os
sr=cv2.dnn_superres.DnnSuperResImpl_create();sr.readModel(os.path.expanduser('~/sr/FSRCNN_x2.pb'));sr.setModel('fsrcnn',2)
def runs(white):
    r=[];s=None
    for i,w in enumerate(list(white)+[True]):
        if not w and s is None:s=i
        if w and s is not None:r.append((s,i));s=None
    r=sorted(r,key=lambda a:a[1]-a[0])[-2:];return sorted(r)
def cut(p):
    im=cv2.imread(p);g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY);out=[]
    wc=(g>215).mean(0)>0.85;wr=(g>215).mean(1)>0.85
    cs,rs=runs(wc),runs(wr)
    for (y0,y1) in rs:
        for (x0,x1) in cs:
            pc=im[y0+3:y1-3,x0+3:x1-3];s=min(pc.shape[:2]);h,w=pc.shape[:2]
            pc=pc[(h-s)//2:(h-s)//2+s,(w-s)//2:(w-s)//2+s]
            u=cv2.resize(sr.upsample(pc),(1080,1080),interpolation=cv2.INTER_LANCZOS4)
            b=cv2.GaussianBlur(u,(0,0),1.2);u=cv2.addWeighted(u,1.35,b,-0.35,0)
            out.append((u,(x0,x1,y0,y1)))
    return out
if __name__=='__main__':
    src,dst=sys.argv[1],sys.argv[2];os.makedirs(dst,exist_ok=True)
    for f in sorted(glob.glob(src+'/*.png')):
        ps=cut(f);n=os.path.basename(f)[:-4]
        for k,(u,box) in enumerate(ps):cv2.imwrite(f'{dst}/{n}_{k+1}.png',u)
        print(n,[b for _,b in ps])
