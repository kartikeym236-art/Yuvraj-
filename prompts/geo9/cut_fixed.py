# Cut a 1024x1024 2x2 grid into 4 panels at the midpoint (inset 10 px to skip any gutter), upscale to 1080x1080.
import cv2,sys,glob,os
sr=cv2.dnn_superres.DnnSuperResImpl_create();sr.readModel(os.path.expanduser('~/sr/FSRCNN_x2.pb'));sr.setModel('fsrcnn',2)
src,dst=sys.argv[1],sys.argv[2];os.makedirs(dst,exist_ok=True)
for f in sorted(glob.glob(src+'/*.png')):
    im=cv2.imread(f);n=os.path.basename(f)[:-4];k=0
    for (y0,y1) in [(10,502),(522,1014)]:
        for (x0,x1) in [(10,502),(522,1014)]:
            k+=1;pc=im[y0:y1,x0:x1]
            u=cv2.resize(sr.upsample(pc),(1080,1080),interpolation=cv2.INTER_LANCZOS4)
            b=cv2.GaussianBlur(u,(0,0),1.2);u=cv2.addWeighted(u,1.35,b,-0.35,0)
            cv2.imwrite(f'{dst}/{n}_{k}.png',u)
    print(n)
