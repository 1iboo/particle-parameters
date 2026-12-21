(() => {
  const content = {
    "zh": {
      "title": "切换 KVM 后，另一台工控机偶发检测超时",
      "intro": "从 PC2 切到 PC1 时，PC2 偶发超时，反向切换时也可能出现。先核对工位和结果回传时间。",
      "link": "查看排查步骤",
      "category": "软件运行异常",
      "symptoms": "故障现象",
      "observation": "PC1 和 PC2 通过 KVM 切换器共用显示器、键盘和鼠标。从 PC2 切到 PC1 后，PC2 的部分工位偶发检测超时。反向切换时，PC1 也可能出现同样的现象。不切换时通常运行正常。",
      "causes": "可能原因",
      "hypothesis": "部分工位的检测线程还负责刷新相机画面、检测结果和计数。如果切换时图像重绘或文字更新变慢，检测线程就可能需要等待。工位平时的检测耗时越接近允许上限，越容易出现超时。",
      "timing": "界面刷新在哪个环节影响检测？",
      "before": "结果回传前：如果界面刷新耗时过长，PLC 可能无法在规定时间内收到本瓶的检测结果。",
      "after": "结果回传后：如果计数显示刷新过慢，下一瓶的处理可能延迟。界面显示的本轮耗时不一定包含这段等待。",
      "checks": "排查步骤",
      "steps": [
        "确认两台工控机是否通过同一台 KVM 切换显示。",
        "记录切换方向和时间，核对报警原文、超时工位及所属工控机。注意区分相机取图超时和 PLC 等待检测结果超时。",
        "按同一触发编号核对采图、算法完成和 PLC 收到结果的时间，确认距离规定的回传时限还有多少余量。",
        "在受控测试中保持设备速度、配方和检测数量一致，对比切换与不切换 KVM 时的超时次数。",
        "核对下方两个 PLC 点位与显示器实际显示的工控机是否一致，留意信号变化是否滞后。",
        "确认现场视觉软件已读取这两个点位，并根据显示状态控制画面和文字刷新。"
      ],
      "action": "建议处理方案",
      "pc1": "指示显示器是否正在显示 PC1 的画面",
      "pc2": "指示显示器是否正在显示 PC2 的画面",
      "policy": "PLC 提供显示状态信号，视觉软件根据这两个点位控制刷新。信号的有效值以现场 PLC 定义为准。两台工控机都要继续检测，只暂停未显示一侧的非必要界面刷新。切回时显示最新数据。",
      "pause": "未显示时可暂停刷新",
      "screen": "相机画面、检测结果、检测数量、剔除数量、采图张数、耗时和帧率的显示。",
      "keep": "必须继续运行",
      "processing": "相机采图、算法判定、实际计数、结果回传、PLC 心跳、报警和必要的存图功能。",
      "notice": "注意事项",
      "verification": "切换时出现超时，并不能证明某个控件有故障。不建议直接放宽超时时限。处理后应复核检测结果、计数、剔除动作和存图。"
    },
    "en": {
      "title": "Intermittent inspection timeouts on the other PC after a KVM switch",
      "intro": "When two industrial PCs share a monitor, first identify the affected station and check when the KVM was switched and when the PLC received the inspection result.",
      "link": "View troubleshooting steps",
      "category": "Software issues",
      "symptoms": "Symptoms",
      "observation": "PC1 and PC2 share a monitor, keyboard and mouse through a KVM switch. After switching to PC1, some stations on PC2 occasionally time out. Switching to PC2 may have the same effect on PC1. Operation is usually normal when the KVM selection stays unchanged.",
      "causes": "Possible cause",
      "hypothesis": "Some inspection threads update camera images, inspection results and counters directly on the screen. If redrawing images or updating text takes longer during a switch, less time may be left to finish the inspection. Stations with less time to spare are more likely to time out.",
      "timing": "Where a delay can affect inspection timing",
      "before": "Before the result is sent: a screen update may delay delivery of the current container’s result to the PLC.",
      "after": "After the result is sent: updating the counters on screen may delay processing of the next container. The time shown for the current inspection cycle may not include this wait.",
      "checks": "Troubleshooting steps",
      "steps": [
        "Check whether the two industrial PCs share a KVM switch.",
        "Record the time and direction of the switch. Note the exact alarm message, the station that timed out and the PC that runs it. Distinguish a camera acquisition timeout from a PLC timeout while waiting for a result.",
        "For the same trigger number, compare the timestamps for image acquisition, algorithm completion and receipt of the result by the PLC. Check how much time remained before the deadline.",
        "In a controlled test, use the same speed, recipe and number of containers. Compare timeout counts with and without KVM switching.",
        "Check that the PLC signals listed below match the PC actually shown on the monitor. Look for any delay when the selection changes.",
        "Confirm that the vision software installed on the machine reads these signals and uses them to control screen updates."
      ],
      "action": "Recommended action",
      "pc1": "Indicates whether the monitor is showing PC1",
      "pc2": "Indicates whether the monitor is showing PC2",
      "policy": "Verify what each signal means in the PLC program used on the machine. Both PCs must continue inspecting. Pause only nonessential screen updates on the PC that is not displayed. When it is selected again, show the latest data.",
      "pause": "Pause these screen updates when the PC is not displayed",
      "screen": "Camera images, inspection results, inspection and reject counts, acquired frame count, elapsed time and frame rate.",
      "keep": "Keep these functions running at all times",
      "processing": "Image acquisition, inspection algorithms, counting, result transmission to the PLC, heartbeat signals, alarms and required image saving.",
      "notice": "Important",
      "verification": "A timeout during KVM switching does not by itself identify a faulty screen control. Do not simply increase the timeout limit. After making changes, verify inspection results, counts, physical rejection and saved images."
    },
    "fr": {
      "title": "Après la commutation du KVM, l’inspection dépasse parfois le délai sur le PC non affiché",
      "intro": "Si les deux PC industriels partagent un écran, identifiez d’abord le poste concerné et comparez l’heure de commutation avec celle de la transmission du résultat.",
      "link": "Voir les étapes de diagnostic",
      "category": "Anomalies de fonctionnement du logiciel",
      "symptoms": "Symptômes",
      "observation": "PC1 et PC2 partagent un écran, un clavier et une souris via un commutateur KVM. Lorsque l’affichage passe sur PC1, certains postes gérés par PC2 dépassent parfois le délai d’inspection. Le phénomène peut aussi toucher PC1 lors du passage sur PC2. Sans commutation, le fonctionnement est généralement normal.",
      "causes": "Cause possible",
      "hypothesis": "Certains traitements d’inspection mettent directement à jour les images des caméras, les résultats et les compteurs à l’écran. Si le rafraîchissement des images ou du texte ralentit lors de la commutation, il peut empiéter sur le temps d’inspection. Plus la marge de temps du poste est faible, plus le risque de dépassement est élevé.",
      "timing": "À quel moment le délai peut-il être dépassé ?",
      "before": "Avant la transmission : le rafraîchissement de l’interface peut retarder la réception par le PLC du résultat du flacon en cours.",
      "after": "Après la transmission : le rafraîchissement des compteurs à l’écran peut retarder le traitement du flacon suivant. Le temps affiché pour le cycle en cours n’inclut pas nécessairement cette attente.",
      "checks": "Étapes de diagnostic",
      "steps": [
        "Vérifiez que les deux PC industriels utilisent le même commutateur KVM.",
        "Notez le sens et l’heure de la commutation. Relevez le libellé exact de l’alarme, le poste qui a dépassé le délai et le PC qui le pilote. Distinguez un dépassement du délai d’acquisition de la caméra d’un dépassement du délai d’attente du résultat par le PLC.",
        "Pour un même numéro de déclenchement, relevez les instants d’acquisition de l’image, de fin de traitement et de réception du résultat par le PLC. Évaluez la marge restante par rapport au délai autorisé.",
        "Lors d’un essai contrôlé, gardez la même cadence, la même recette et le même nombre de flacons. Comparez le nombre de dépassements avec et sans commutation.",
        "Vérifiez que les signaux du PLC indiqués ci-dessous correspondent au PC réellement affiché. Recherchez un éventuel retard lors du changement d’état.",
        "Confirmez que le logiciel de vision installé sur la machine lit ces signaux et les utilise pour piloter le rafraîchissement de l’interface."
      ],
      "action": "Mesure corrective recommandée",
      "pc1": "Indique si PC1 est affiché",
      "pc2": "Indique si PC2 est affiché",
      "policy": "Vérifiez la signification des signaux dans le programme du PLC de la machine. Les deux PC doivent poursuivre l’inspection. Seul le rafraîchissement non indispensable de l’interface du PC non affiché doit être suspendu. Lorsque ce PC est de nouveau affiché, présentez les dernières données disponibles.",
      "pause": "Affichage à suspendre sur le PC non sélectionné",
      "screen": "Images des caméras, résultats d’inspection, compteurs de flacons inspectés et rejetés, nombre d’images acquises, temps de traitement et fréquence d’acquisition.",
      "keep": "Fonctions à maintenir actives",
      "processing": "Acquisition des images, décision de l’algorithme, comptage effectif, transmission des résultats, signal de vie, alarmes et enregistrement des images requises.",
      "notice": "Précautions",
      "verification": "Un dépassement de délai lors de la commutation ne suffit pas à incriminer un élément de l’interface. Ne commencez pas par allonger le délai autorisé. Après intervention, vérifiez les résultats d’inspection, les compteurs, l’éjection des flacons et l’enregistrement des images."
    },
    "ru": {
      "title": "Тайм-аут контроля на другом ПК при переключении KVM",
      "intro": "Если два промышленных компьютера используют один монитор, сначала определите, на какой станции возник тайм-аут, когда переключили KVM и когда был передан результат.",
      "link": "Перейти к диагностике",
      "category": "Сбои в работе ПО",
      "symptoms": "Признаки неисправности",
      "observation": "PC1 и PC2 используют общий монитор, клавиатуру и мышь через KVM. После переключения на PC1 на некоторых станциях PC2 иногда возникает тайм-аут. При переключении в обратную сторону то же возможно на PC1. Без переключения система обычно работает нормально.",
      "causes": "Возможные причины",
      "hypothesis": "Некоторые потоки контроля сами обновляют изображения с камер, результаты контроля и показания счётчиков. Если при переключении перерисовка экрана или обновление текста замедляется, на контроль остаётся меньше времени. Чем меньше запас времени у станции, тем выше вероятность тайм-аута.",
      "timing": "На каком этапе может возникнуть задержка",
      "before": "До передачи результата: обновление интерфейса может задержать поступление результата контроля текущего флакона в PLC.",
      "after": "После передачи результата: обновление показаний счётчиков может задержать обработку следующего флакона. Это ожидание не всегда входит во время текущего цикла, указанное на экране.",
      "checks": "Порядок диагностики",
      "steps": [
        "Проверьте, используют ли оба промышленных компьютера один KVM-переключатель.",
        "Запишите направление и время переключения. Сверьте точный текст аварийного сообщения и определите, на какой станции и на каком компьютере возник тайм-аут. Отличайте тайм-аут получения изображения с камеры от тайм-аута ожидания результата на стороне PLC.",
        "Для одного и того же номера триггера сопоставьте время получения изображения, завершения алгоритма и получения результата в PLC. Сравните оставшееся время с допустимым пределом.",
        "В контролируемых условиях сравните число тайм-аутов при переключении KVM и без него. Скорость, рецепт и количество проверенных флаконов должны быть одинаковыми.",
        "Сверьте значения перечисленных ниже сигналов PLC с тем, какой компьютер фактически отображается на мониторе. Проверьте, нет ли задержки при изменении сигналов.",
        "Убедитесь, что установленное на машине ПО технического зрения считывает эти сигналы и управляет обновлением интерфейса в соответствии с ними."
      ],
      "action": "Рекомендуемое решение",
      "pc1": "Показывает, выводится ли на монитор изображение с PC1",
      "pc2": "Показывает, выводится ли на монитор изображение с PC2",
      "policy": "Уточните значение сигналов по программе PLC на машине. Контроль на обоих компьютерах должен продолжаться. На компьютере, изображение с которого не выводится на монитор, приостанавливайте только необязательные обновления интерфейса. При обратном переключении выводите актуальные данные.",
      "pause": "Что не обновлять, пока компьютер не выведен на монитор",
      "screen": "Изображения с камер, результаты контроля, показания счётчиков проверенных и отбракованных изделий, число полученных кадров, время обработки и частоту кадров.",
      "keep": "Что должно работать непрерывно",
      "processing": "Получение изображений, принятие решения алгоритмом, фактический подсчёт изделий, передача результатов, сигнал работоспособности, аварийная сигнализация и сохранение необходимых изображений.",
      "notice": "Важные замечания",
      "verification": "Сам по себе тайм-аут при переключении не доказывает, что неисправен конкретный элемент интерфейса. Не рекомендуется просто увеличивать допустимое время ожидания. После внесения изменений проверьте результаты контроля, показания счётчиков, отбраковку и сохранение изображений."
    },
    "tr": {
      "title": "KVM geçişinden sonra diğer bilgisayarda zaman zaman denetim zaman aşımı görülüyor",
      "intro": "İki endüstriyel bilgisayar aynı monitörü kullanıyorsa önce hangi istasyonun zaman aşımına uğradığını, geçişin ne zaman yapıldığını ve sonucun ne zaman iletildiğini kontrol edin.",
      "link": "Sorun giderme adımlarını görüntüle",
      "category": "Yazılımın çalışmasıyla ilgili sorunlar",
      "symptoms": "Belirtiler",
      "observation": "PC1 ve PC2, KVM üzerinden aynı monitörü, klavyeyi ve fareyi kullanır. PC1’e geçildiğinde PC2’deki bazı istasyonlarda ara sıra zaman aşımı görülür. Ters yönde geçişte aynı durum PC1’de de görülebilir. Geçiş yapılmadığında sistem genellikle normal çalışır.",
      "causes": "Olası nedenler",
      "hypothesis": "Bazı denetim iş parçacıkları kamera görüntülerini, denetim sonuçlarını ve ekrandaki sayaç değerlerini doğrudan günceller. Geçiş sırasında ekranın yeniden çizilmesi veya metnin güncellenmesi yavaşlarsa denetime ayrılan sürenin bir kısmı bu işlemlere gidebilir. İstasyonda kalan süre ne kadar azsa zaman aşımı olasılığı o kadar yüksektir.",
      "timing": "Gecikme hangi aşamada oluşabilir?",
      "before": "Sonuç iletilmeden önce: arayüzün yenilenmesi, o şişenin denetim sonucunun PLC’ye ulaşmasını geciktirebilir.",
      "after": "Sonuç iletildikten sonra: ekrandaki sayaç değerlerinin güncellenmesi bir sonraki şişenin işlenmesini geciktirebilir. Bu bekleme, ekranda gösterilen çevrim süresine dâhil olmayabilir.",
      "checks": "Sorun giderme adımları",
      "steps": [
        "İki endüstriyel bilgisayarın aynı KVM anahtarını kullanıp kullanmadığını kontrol edin.",
        "Geçiş yönünü ve saatini kaydedin. Alarm mesajının tam metnini kontrol edin; zaman aşımının hangi istasyonda ve hangi endüstriyel bilgisayarda oluştuğunu belirleyin. Kameradan görüntü alma zaman aşımı ile PLC’nin sonucu beklerken zaman aşımına uğramasını birbirinden ayırın.",
        "Aynı tetikleme numarası için görüntünün alındığı, algoritmanın tamamlandığı ve sonucun PLC’ye ulaştığı anları karşılaştırın. Kalan süreyi izin verilen süreyle karşılaştırın.",
        "Kontrollü bir testte hızı, reçeteyi ve ürün sayısını aynı tutun. KVM geçişi yapılan ve yapılmayan durumlarda zaman aşımı sayılarını karşılaştırın.",
        "Aşağıdaki PLC sinyallerinin monitörde gerçekten hangi bilgisayarın görüntülendiğiyle uyumlu olduğunu kontrol edin. Sinyal değişiminin gecikip gecikmediğine bakın.",
        "Sahadaki görüntü işleme yazılımının bu sinyalleri okuduğunu ve arayüzün yenilenmesini bu sinyallere göre yönettiğini doğrulayın."
      ],
      "action": "Önerilen çözüm",
      "pc1": "PC1’in monitörde görüntülenip görüntülenmediğini belirtir",
      "pc2": "PC2’nin monitörde görüntülenip görüntülenmediğini belirtir",
      "policy": "Sinyallerin anlamını sahadaki PLC programına göre doğrulayın. Her iki bilgisayarda da denetim devam etmelidir. Yalnızca monitörde görüntülenmeyen bilgisayardaki zorunlu olmayan ekran güncellemelerini duraklatın. Bu bilgisayara geri dönüldüğünde güncel verileri gösterin.",
      "pause": "Bilgisayar görüntülenmiyorken ekranda güncellenmeyecek bilgiler",
      "screen": "Kamera görüntüleri, denetim sonuçları, denetlenen ve reddedilen ürün sayıları, alınan görüntü sayısı, işlem süresi ve kare hızı.",
      "keep": "Kesintisiz sürdürülmesi gereken işlemler",
      "processing": "Görüntü alma, algoritmanın karar vermesi, ürünlerin fiilen sayılması, sonuçların iletilmesi, yaşam sinyalinin gönderilmesi, alarmlar ve gerekli görüntülerin kaydedilmesi.",
      "notice": "Dikkat edilecek noktalar",
      "verification": "Yalnızca geçiş sırasında zaman aşımı görülmesi, belirli bir arayüz öğesinin arızalı olduğunu kanıtlamaz. Doğrudan zaman aşımı süresini uzatmak da önerilmez. Değişiklikten sonra denetim sonuçlarını, sayımları, ürünlerin reddedilmesini ve görüntülerin kaydedilmesini doğrulayın."
    },
    "es": {
      "title": "Al cambiar de PC en el KVM, algunas inspecciones del otro PC superan el tiempo límite",
      "intro": "Si dos PC industriales comparten un monitor, identifique primero la estación afectada y compruebe cuándo se cambió de PC y cuándo recibió el PLC el resultado.",
      "link": "Ver los pasos de diagnóstico",
      "category": "Problemas de funcionamiento del software",
      "symptoms": "Síntomas",
      "observation": "PC1 y PC2 comparten monitor, teclado y ratón mediante un conmutador KVM. Al seleccionar PC1, algunas estaciones de PC2 superan ocasionalmente el tiempo límite de inspección. Al seleccionar PC2 puede ocurrir lo mismo en PC1. Si no se cambia de PC, el funcionamiento suele ser normal.",
      "causes": "Posible causa",
      "hypothesis": "Algunos hilos de inspección actualizan directamente en pantalla las imágenes de las cámaras, los resultados y los contadores. Si al cambiar de PC se tarda más en redibujar las imágenes o en actualizar el texto, puede quedar menos tiempo para terminar la inspección. Las estaciones con menos margen son más propensas a superar el tiempo límite.",
      "timing": "En qué etapa puede producirse el retraso",
      "before": "Antes del envío: la actualización de la pantalla puede retrasar la llegada al PLC del resultado del envase en curso.",
      "after": "Después del envío: actualizar los contadores en pantalla puede retrasar el procesamiento del siguiente envase. El tiempo que se muestra para el ciclo en curso no siempre incluye esa espera.",
      "checks": "Pasos de diagnóstico",
      "steps": [
        "Compruebe si los dos PC industriales comparten un conmutador KVM.",
        "Anote la hora y el sentido del cambio (de PC1 a PC2 o viceversa). Registre el texto exacto de la alarma, la estación que superó el tiempo límite y el PC que la controla. Distinga un retraso en la captura de imágenes de un tiempo de espera agotado en el PLC al recibir el resultado.",
        "Para un mismo número de disparo, compare las horas de adquisición de las imágenes, de finalización del algoritmo y de recepción del resultado por el PLC. Compruebe cuánto margen quedaba antes de vencer el plazo.",
        "En una prueba controlada, mantenga la misma velocidad, receta y cantidad de envases. Compare el número de tiempos de espera agotados con y sin cambios de PC en el KVM.",
        "Compruebe que las señales del PLC indicadas a continuación corresponden al PC que aparece en el monitor. Observe si las señales cambian con retraso.",
        "Verifique que el software de visión instalado en la máquina lee estas señales y las utiliza para controlar la actualización de la pantalla."
      ],
      "action": "Medida recomendada",
      "pc1": "Indica si el monitor muestra PC1",
      "pc2": "Indica si el monitor muestra PC2",
      "policy": "Confirme el significado de cada señal en el programa del PLC de la máquina. Ambos PC deben seguir realizando la inspección. Suspenda solo las actualizaciones de pantalla que no sean necesarias en el PC que no se muestra. Al volver a seleccionarlo, la pantalla debe mostrar los datos más recientes.",
      "pause": "Actualizaciones de pantalla que se pueden suspender cuando no se muestra el PC",
      "screen": "Imágenes de las cámaras, resultados de inspección, contadores de envases inspeccionados y rechazados, número de imágenes adquiridas, tiempo transcurrido y frecuencia de imagen.",
      "keep": "Funciones que deben mantenerse activas",
      "processing": "Adquisición de imágenes, algoritmos de inspección, recuento de envases, envío de resultados al PLC, señales de vida, alarmas y almacenamiento de las imágenes necesarias.",
      "notice": "Precauciones",
      "verification": "Que se supere el tiempo límite al cambiar de PC no demuestra por sí solo que falle un control de la interfaz. No se recomienda limitarse a ampliar ese plazo. Tras aplicar los cambios, verifique los resultados de inspección, los recuentos, la expulsión física de los envases rechazados y las imágenes guardadas."
    },
    "it": {
      "title": "Dopo la commutazione del KVM, l’ispezione sul PC non visualizzato talvolta supera il tempo limite",
      "intro": "Se i due PC industriali condividono un monitor, individuare innanzitutto la stazione interessata e confrontare l’ora della commutazione con quella di trasmissione del risultato.",
      "link": "Visualizza la procedura di diagnosi",
      "category": "Anomalie di funzionamento del software",
      "symptoms": "Sintomi",
      "observation": "PC1 e PC2 condividono monitor, tastiera e mouse tramite uno switch KVM. Quando si passa a PC1, alcune stazioni gestite da PC2 superano occasionalmente il tempo limite di ispezione. Passando da PC1 a PC2, lo stesso problema può verificarsi su PC1. Senza commutazione, il funzionamento è generalmente regolare.",
      "causes": "Possibile causa",
      "hypothesis": "Alcuni thread di ispezione aggiornano direttamente le immagini delle telecamere, i risultati e i contatori a video. Se durante la commutazione rallenta l’aggiornamento delle immagini o del testo, può ridursi il tempo disponibile per l’ispezione. Minore è il margine di tempo della stazione, maggiore è il rischio di timeout.",
      "timing": "In quale fase si può superare il tempo limite?",
      "before": "Prima della trasmissione: l’aggiornamento dell’interfaccia può ritardare l’arrivo al PLC del risultato relativo al flacone in esame.",
      "after": "Dopo la trasmissione: l’aggiornamento dei contatori a video può ritardare l’elaborazione del flacone successivo. Il tempo visualizzato per il ciclo in corso non comprende necessariamente questa attesa.",
      "checks": "Procedura di diagnosi",
      "steps": [
        "Verificare che i due PC industriali utilizzino lo stesso switch KVM.",
        "Annotare la direzione e l’ora della commutazione. Rilevare il testo esatto dell’allarme, la stazione che ha superato il tempo limite e il PC che la gestisce. Distinguere il timeout di acquisizione della telecamera da quello del PLC in attesa del risultato.",
        "Per lo stesso numero di trigger, rilevare gli istanti di acquisizione dell’immagine, di fine elaborazione e di ricezione del risultato da parte del PLC. Valutare il margine residuo rispetto al tempo limite consentito.",
        "In una prova controllata, a parità di velocità, ricetta e numero di flaconi, confrontare il numero di timeout con e senza commutazione.",
        "Verificare che i segnali del PLC indicati di seguito corrispondano al PC effettivamente visualizzato. Controllare se il cambio di stato del segnale avviene in ritardo.",
        "Verificare che il software di visione installato sulla macchina legga questi segnali e li utilizzi per gestire l’aggiornamento dell’interfaccia."
      ],
      "action": "Intervento consigliato",
      "pc1": "Indica se è visualizzato PC1",
      "pc2": "Indica se è visualizzato PC2",
      "policy": "Verificare il significato dei segnali nel programma del PLC della macchina. Entrambi i PC devono continuare a eseguire le ispezioni. Sospendere soltanto gli aggiornamenti non indispensabili dell’interfaccia sul PC non visualizzato. Quando si torna a quel PC, visualizzare i dati più recenti.",
      "pause": "Aggiornamenti da sospendere sul PC non visualizzato",
      "screen": "Immagini delle telecamere, risultati di ispezione, contatori dei flaconi ispezionati e scartati, numero di immagini acquisite, tempo di elaborazione e frequenza di acquisizione.",
      "keep": "Funzioni da mantenere sempre attive",
      "processing": "Acquisizione delle immagini, decisione dell’algoritmo, conteggio effettivo, trasmissione dei risultati, segnale di heartbeat, allarmi e salvataggio delle immagini richieste.",
      "notice": "Avvertenze",
      "verification": "Un timeout in coincidenza con la commutazione non basta per attribuire il guasto a un elemento dell’interfaccia. Non aumentare il tempo limite come primo intervento. Dopo l’intervento, verificare i risultati di ispezione, i conteggi, lo scarto dei flaconi e il salvataggio delle immagini."
    }
  };

  const grid = document.querySelector("#support .workflow-grid");
  const view = document.getElementById("support-kvm");
  const card = document.createElement("article");
  card.className = "workflow-card kvm-entry";
  card.innerHTML = `
    <span class="workflow-card-index">08</span>
    <h2 data-kvm="title"></h2>
    <p data-kvm="intro"></p>
    <a href="#support-kvm" class="workflow-card-link" data-kvm="link"></a>`;
  grid.append(card);

  window.renderKvmLanguage = code => {
    const text = content[code] || content.zh;
    for (const root of [card, view]) {
      root.querySelectorAll("[data-kvm]").forEach(el => {
        el.textContent = text[el.dataset.kvm];
      });
    }
    view.querySelectorAll(".field-back").forEach(a => {
      a.textContent = "‹ " + document.getElementById("nav-support").textContent;
    });
    view.querySelector("ol").replaceChildren(...text.steps.map(step => {
      const item = document.createElement("li");
      item.textContent = step;
      return item;
    }));
  };
})();
