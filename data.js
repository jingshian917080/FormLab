// Each entry pairs Traditional Chinese and English with a vertical bar.
const topics=['肌力訓練|Strength','飲食營養|Nutrition','暖身伸展|Mobility','有氧運動|Cardio','日常與恢復|Recovery','新手入門|Getting started']
const sources=[
['CDC · Physical activity','https://www.cdc.gov/physical-activity-basics/guidelines/adults.html'],
['USDA · MyPlate','https://www.myplate.gov/'],
['American Heart Association','https://www.heart.org/en/health-topics/cardiac-rehab/getting-physically-active/develop-a-physical-activity-plan-for-you'],
['CDC · Sleep','https://www.cdc.gov/sleep/about/']]
const guides=[
[0,0,'如何選擇起始重量？|Picking a starting load','先用徒手或輕重量練習。試做 8 次，最後一次也應該能平穩控制，並保留再做幾次的餘裕。|Practice unloaded or with a light weight. Try eight reps. The last one should still look smooth, with several more possible.','如果要靠甩動或縮短動作才能完成，就先減重。記下重量和次數，下一次先求動作一致。|Reduce the load if you need momentum or cut the movement short. Log weight and reps and aim for consistency next time.'],
[0,0,'漸進超負荷怎麼做？|Progressive overload','把同一個動作固定練一段時間。例如從兩組各 8 次開始，逐步加到各 10 次。|Keep a movement in your routine. For example, start at two sets of eight and work towards ten each.','當每組都能控制，下一次可小幅加重並減少次數。一次只改一個變數，容易看出進步。|Once every set is controlled, try a small increase in weight with fewer reps. Change one variable at a time.'],
[1,1,'超商也能搭出均衡的一餐|A balanced convenience-store meal','先選全穀飯糰或地瓜，搭配茶葉蛋、雞胸或無糖豆漿，再加生菜沙拉和一份水果。|Start with a whole-grain rice ball or sweet potato. Add eggs, chicken or unsweetened soy milk, then salad and fruit.','比較包裝上的每份含量與總份數。醬料可分開加，飲料選水。份量依飢餓感與活動量調整。|Check servings per pack as well as nutrients per serving. Add dressing separately, drink water and adjust portions to appetite and activity.'],
[1,1,'便當怎麼選？|Building a lunch box','把蔬菜和水果擺進約半個餐盤，另一半搭配全穀飯與豆腐、魚、蛋或肉。|Fill roughly half the plate with vegetables and fruit. Pair whole grains with tofu, fish, eggs or meat on the other half.','例如糙米飯、滷豆干、兩樣青菜，午餐後再吃一顆橘子。素食者可輪替毛豆、豆腐與扁豆。|Try brown rice, braised tofu, two greens and a mandarin. Rotate edamame, tofu and lentils for variety.'],
[2,2,'訓練前的 5 分鐘|Five minutes to warm up','先慢走兩分鐘，再逐步加快一分鐘。最後兩分鐘，輕鬆練習今天的第一個動作，例如徒手坐站。|Walk slowly for two minutes and gradually pick up the pace for one. Spend two more minutes rehearsing the first movement, such as a chair squat.','如果身體仍然僵硬，可以延長暖身。準備負重時，先用較輕的重量試做。|Take longer if you still feel stiff. Rehearse with a lighter load before lifting.'],
[2,2,'收操與小腿伸展|Cooling down and calf mobility','跑步後逐漸減速，再慢走 5 到 10 分鐘，讓呼吸慢慢平穩。|After running, gradually slow down and walk easily for five to ten minutes as breathing settles.','面向牆壁扶穩，一腳向後踩，腳跟貼地，前膝微彎。感到輕微拉伸即可，保持呼吸，換邊。避免彈震。|Brace against a wall. Step one foot back with the heel down and bend the front knee until you feel a mild stretch. Breathe, switch sides and avoid bouncing.'],
[3,0,'快走也算有氧嗎？|Does brisk walking count?','快走到能交談但不容易唱歌，通常就接近中等強度。先挑一段平坦、照明良好的路線。|A pace where talking is possible but singing is difficult is typically moderate. Choose a flat, well-lit route.','一般成人可逐步朝每週 150 分鐘中等強度有氧活動前進，分成短段累積也可以。|Adults can build toward 150 minutes of moderate aerobic activity a week. Short bouts count too.'],
[3,0,'從走路到慢跑|From walking to jogging','先慢走暖身。能自在快走後，試著在散步途中加入 30 秒輕鬆慢跑，接著走兩分鐘。|Warm up by walking. Once brisk walks feel comfortable, try adding a 30-second easy jog, followed by two minutes of walking.','依感受重複，最後慢走收操。若呼吸跟不上，就回到走路，下次先維持相同時間。|Repeat as comfortable and finish with an easy walk. If breathless, walk and keep the same duration next time.'],
[4,3,'晚間恢復與睡眠|Sleep and recovery','18 到 60 歲成人一般每天需要至少 7 小時睡眠。先固定起床時間，再回推適合的就寢時間。|Adults aged 18–60 generally need at least seven hours of sleep. Pick a regular wake time and work backward to plan bedtime.','睡前半小時收起手機，讓房間保持安靜舒適。若持續睡不好或白天嗜睡，請諮詢醫療人員。|Put away screens half an hour before bed and keep the room quiet. Seek medical advice for persistent sleep problems or daytime sleepiness.'],
[4,0,'把活動放進讀書空檔|Movement between study sessions','把每天已經會做的事當提示，例如每讀完一章，就起身裝水或走一圈。|Use an existing routine as a cue. Refill your water or walk a lap after each chapter.','在「我的空間」記下今天是否有起身活動。一週後回顧哪個時段最容易做到。|Check off a movement break in My Space. After a week, review which time worked best.'],
[5,0,'第一週從哪裡開始？|Your first week','挑兩個不連續的日子，先學坐站、牆面伏地挺身與臀橋。在其他日子走一小段路。|Pick two nonconsecutive days to practice chair squats, wall push-ups and bridges. Walk a little on other days.','建立習慣後再擴充到全身主要肌群。一般成人的目標包括每週至少兩天肌力活動。|Gradually include all major muscle groups. Adult guidelines include muscle strengthening on at least two days each week.']]
const muscles=['腿部|Legs','胸部|Chest','背部|Back','臀部|Glutes','肩部|Shoulders','核心|Core','手臂|Arms']
const moves=[
[0,0,'椅子坐站|Chair squat','選靠牆穩固的椅子。雙腳踩穩，臀部後移輕觸椅面，吐氣站起。避免直接跌坐。|Use a stable chair against a wall. Plant your feet, sit back to tap the seat and exhale to stand. Avoid dropping down.'],
[1,0,'牆面伏地挺身|Wall push-up','手掌撐牆略寬於肩，身體成一直線。彎肘靠近牆面，再推回，避免腰部下沉。|Place hands a little wider than shoulders on a wall. Keep the body straight, bend elbows toward the wall and press away without sagging.'],
[2,0,'俯臥 W 提拉|Prone W raise','俯臥，手臂呈 W，額頭墊毛巾。肩胛輕輕後收，抬手再慢放，避免抬頭。|Lie face down with arms in a W and forehead on a towel. Draw shoulder blades together, gently lift hands and lower without lifting the head.'],
[3,0,'臀橋|Glute bridge','仰躺屈膝，雙腳踏地。臀部出力抬髖至身體成斜線，緩慢放下，不要拱腰。|Lie on your back with knees bent. Press feet down, lift hips until aligned with thighs and trunk, then lower without arching.'],
[4,0,'牆面滑手|Wall slide','面向牆壁，前臂靠牆。手臂緩慢往上滑到舒適高度再放下，肋骨維持穩定。|Face a wall with forearms on it. Slide upward to a comfortable height and return while keeping the ribs still.'],
[5,0,'鳥狗式|Bird dog','四足跪姿，慢慢伸出對側的手腳。保持骨盆水平，回到起點再換邊。|From all fours, extend the opposite arm and leg. Keep hips level, return and switch sides.'],
[0,1,'高腳杯深蹲|Goblet squat','胸前抱穩啞鈴，屈髖屈膝下蹲，再踩穩站起。膝蓋朝腳尖方向。|Hold one dumbbell at chest height. Bend hips and knees, then press through your feet to rise. Track knees over toes.'],
[1,1,'啞鈴地板臥推|Floor press','仰躺屈膝，啞鈴位於胸側，手腕在手肘上方。推起後慢慢放回上臂碰地。|Lie with knees bent, weights beside the chest and wrists over elbows. Press up and lower until the upper arms touch down.'],
[2,1,'單臂啞鈴划船|One-arm row','一手扶穩長椅，屈髖保持背部穩定。另一手把啞鈴拉向腰側再放下，避免扭身。|Brace one hand on a bench and hinge with a steady back. Row toward your hip and lower without twisting.'],
[3,1,'羅馬尼亞硬舉|Romanian deadlift','膝蓋微彎，髖部向後推，啞鈴沿腿下降。背部保持穩定，腿後側有張力時回正。|Soften knees, push hips back and keep weights near your legs. Maintain a steady spine and rise when hamstrings feel taut.'],
[4,1,'啞鈴側平舉|Lateral raise','手肘微彎，輕啞鈴由兩側抬至舒適高度，緩慢放下，避免聳肩借力。|With elbows soft, raise light weights out to a comfortable height. Lower slowly without shrugging.'],
[6,1,'槌式彎舉|Hammer curl','掌心相對，手肘靠近身體，屈肘提起再緩慢下放，避免前後甩動。|Keep palms facing inward and elbows near your sides. Curl and lower slowly without swinging.']]

