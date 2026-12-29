# The browser version of Bargin, for bargin-landing/app
cd /home/claude/app; cp app.json /tmp/app.json.web; mv metro.config.js /home/claude/mc.keep.js
python3 -I -c "
import json
a=json.load(open('app.json')); e=a['expo']; e['web']['output']='single'; e.setdefault('experiments',{})['baseUrl']='/app'
json.dump(a,open('app.json','w'),indent=2)"
K=THE_PUBLIC_KEY_FROM_bargin-app_.env.local; rm -rf /home/claude/webapp
EXPO_PUBLIC_SUPABASE_URL=https://pdqkjaeirgewekemptdb.supabase.co EXPO_PUBLIC_SUPABASE_ANON_KEY=$K timeout 200 npx expo export -p web --clear --output-dir /home/claude/webapp > /tmp/ew.txt 2>&1; tail -3 /tmp/ew.txt
cp /tmp/app.json.web app.json; mv /home/claude/mc.keep.js metro.config.js
