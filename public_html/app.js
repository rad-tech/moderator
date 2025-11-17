// radtechmx 20251113

            const CLOCK_STOPPED = -1; // flag for identifying when the clock is stopped
            var CLOCK_PAUSED = false; // flag indicating clock is paused
            var clock_interval = CLOCK_STOPPED; // clock updater
            var clock_time = 0; // measure in seconds
            var clock_real_time = 0; // the countdown clock time
            var participants = []; // participants in debate
            
            // Rule
            function is_clock_running(flag = true) {
                if (clock_interval !== CLOCK_STOPPED) {
                    if (flag) {
                        alert('Clock is runnig! Stop it first.');
                    }
                    return true;
                }
                return false;
            }

            function is_clock_paused() {
                return CLOCK_PAUSED;
            }

            // Shows the actual time
            function clock_display() {
                
                let minutes = Math.trunc(clock_real_time / 60);
                let seconds = clock_real_time % 60;
                console.log('clock_real_time: ' + clock_real_time);
                console.log('minutes: ' + minutes);
                console.log('seconds: ' + seconds);
                let time = new Date(2000, 0, 1, 0, minutes, seconds);
                let currentTime = time.toTimeString(); // 00:00:30 GMT-0600 (Central Standard Time)
                timestr = currentTime.substring(3, 8);
                console.log('timestr: ' + timestr);
                if (!CLOCK_PAUSED) {
                    clock_real_time--;
                }
                
                document.getElementById("clock").innerHTML = timestr;
                
                if (clock_real_time < 0) {
                    console.log('display clearInterval');
                    clearInterval(clock_interval);
                    clock_interval = CLOCK_STOPPED;
                    console.log('clock_interval: ' + clock_interval);
                }
            }
            
            // Start running clock
            function clock_start(p_time) {
                clock_time = p_time;
                clock_real_time = p_time;
                clock_display();
                console.log('start setInterval');
                clock_interval = setInterval(clock_display, 1000);
                console.log('clock_interval: ' + clock_interval);
            }
            
            // Stop running clock
            function clock_stop() {
                if (is_clock_running(false)) {
                    console.log('stop clearInterval');
                    clearInterval(clock_interval);
                    clock_interval = CLOCK_STOPPED;
                    CLOCK_PAUSED = false;
                    document.getElementById("clock").innerHTML = "Stopped";
                } else {
                    console.log('Stop clock ignored');
                }
            }
            
            // Pause running clock
            function clock_pause() {
                if (is_clock_running(false) && !is_clock_paused()) {
                    CLOCK_PAUSED = true;
                    document.getElementById("clock").innerHTML = "Paused";
                    console.log('clock paused');
                } else {
                    console.log('clock pause ignored');
                }
            }

            // Continue running clock
            function clock_continue() {
                if (is_clock_running(false) && is_clock_paused()) {
                    CLOCK_PAUSED = false;
                    console.log('clock continuing');
                } else {
                    console.log('clock continue ignored');
                }
            }

            // Restart running clock
            function clock_restart() {
                if ((is_clock_running(false) && is_clock_paused()) || (!is_clock_running(false) && !is_clock_paused())) {
                    clock_stop();
                    clock_start(clock_time);
                } else {
                    console.log('clock restart ignored');
                }
            }
            
            // Resets clock time
            // function clock_reset() {
            //     console.log('reset clearInterval');
            //     clearInterval(clock_interval);
            //     clock_interval = CLOCK_STOPPED;
            //     clock_real_time = clock_time;
            //     clock_display();
            // }

            // Start running clock for exposition time
            function start_exposition() {
                et = document.getElementById('id_exposition_time').value;
                console.log(et);
                clock_start(et);
            }

            // Start running clock for replica time
            function start_replica() {
                et = document.getElementById('id_replica_time').value;
                console.log(et);
                clock_start(et);
            }

            // Start running clock for allusion replica
            function start_allusion_replica() {
                et = document.getElementById('id_allusion_replica_time').value;
                console.log(et);
                clock_start(et);
            }
            
            // Add a participant to list
            function participant_add() {
                pn = document.getElementById('id_participant_name').value;
                console.log(pn);
                if (pn.length === 0) {
                    alert('Empty name!');
                    return;
                }

                if (participants.includes(pn)) {
                    alert(pn + ' already exists');
                    return;
                }
                
                document.getElementById('id_participant_name').value = '';
                participants.push(pn);
                participants_update();

                console.log('no. ' + (participants.length > 0));
                bt = document.getElementById('id_prepare_rounds');
                bt.disabled = !(participants.length > 0);
            }
            
            function participant_remove() {
                pn = document.getElementById('id_participant_name').value;
                console.log(pn);
                if (pn.length === 0) {
                    alert('Empty name!');
                    return;
                }

                if (!participants.includes(pn)) {
                    alert(pn + ' does nott exists');
                    return;
                }

                let i = participants.indexOf(pn);
                participants.splice(i, 1);
                participants_update();

                console.log('no. ' + (participants.length > 0))
                bt = document.getElementById('id_prepare_rounds');
                bt.disabled = !(participants.length > 0);
            }
            
            // Shows list of paticipants
            function participants_update() {
                lst = participants.join('<br />');
                document.getElementById('id_participants').innerHTML = lst;
            }
            
            // Builds a table with nmber_of_rounds rows
            // Each row has a column for each participant
            // Each cell has Exposition button, Replica checkbox and button, and Allusion relica checbox and button
            function participants_prepare_rounds() {

                if (participants.length === 0) {
                    alert('Add participants firts!');
                    return;
                }

                table = document.getElementById('rounds_table');
                /*console.log(table.rows.length);
                for(i = 1; i < table.rows.length; i++) {
                    table.deleteRow(i);
                }*/
                
                // table heads
                table_heads = document.getElementById('table_heads');
                cell = table_heads.insertCell(0);
                cell.innerHTML = 'ROUND';
                
                participants.forEach(function f(item, idx) {
                        console.log(idx + ", " + item);
                        cell = table_heads.insertCell(idx+1);
                        //cell.innerHTML = item.toUpperCase(); 
                    });
                
                // table rows - rounds
                let rounds = document.getElementById('id_rounds').value;
                let replicas = document.getElementById('id_replica_turns').value;
                let allusion_replicas = document.getElementById('id_allusion_replica_turns').value;

                for(i = 0; i < rounds; i++) {
                    
                    row = table.insertRow(i + 1);
                    cell = row.insertCell(0);
                    cell.innerHTML = i + 1;
                    cell.className = 'fs1 align-middle justify-content-center';

                    // columns per partcipant, one table row per round
                    for(j=0; j < participants.length; j++) {
                        cell = row.insertCell(j +1);
                        txt = document.createElement('div');
                        txt.innerHTML = participants[j].toUpperCase();
                        cell.appendChild(txt);
 
                        cb = document.createElement('input');
                        cb.type = 'button';
                        cb.value = 'Exposition';
                        cb.className = 'btn btn-primary mt-1';
                        cb.addEventListener('click', evt_start_exposition);
                        cell.appendChild(cb);
                        
                        // exposition and replicas
                        for(k=0; k<replicas;k++) {
                            ck = document.createElement('input');
                            ck.type='checkbox';
                            ck.className='form-check-input';
                            ck.value='';
                            ck.checked=false;

                            cb = document.createElement('input');
                            cb.type='button';
                            cb.value='Reply';
                            cb.className='btn btn-success mt-1 ms-3';
                            cb.addEventListener('click', evt_start_replica);

                            dv = document.createElement('div');
                            dv.append(ck);
                            dv.append(cb);
                            cell.appendChild(dv);
                        }
                        
                        // Allusion replicas
                        for(k=0; k<allusion_replicas;k++) {
                            ck = document.createElement('input');
                            ck.type='checkbox';
                            ck.className='form-check-input';
                            ck.value='';
                            ck.checked=false;

                            cb = document.createElement('input');
                            cb.type='button';
                            cb.value='A Reply';
                            cb.className='btn btn-warning mt-1 ms-3';
                            cb.addEventListener('click', evt_start_allusion_replica);

                            dv = document.createElement('div');
                            dv.append(ck);
                            dv.append(cb);
                            cell.appendChild(dv);
                        }
                    }
                    
                    document.getElementById('id_prepare_rounds').setAttribute('disabled','disabled');

                    document.getElementById('id_exposition_time').setAttribute('disabled','disabled');
                    document.getElementById('id_replica_time').setAttribute('disabled','disabled');
                    document.getElementById('id_allusion_replica_time').setAttribute('disabled','disabled');
                    document.getElementById('id_rounds').setAttribute('disabled','disabled');
                    document.getElementById('id_replica_turns').setAttribute('disabled','disabled');
                    document.getElementById('id_allusion_replica_turns').setAttribute('disabled','disabled');
                    document.getElementById('id_btn_add').setAttribute('disabled','disabled');
                    document.getElementById('id_btn_remove').setAttribute('disabled','disabled');
                    document.getElementById('id_btn_stop').removeAttribute('disabled');
                    document.getElementById('id_btn_pause').removeAttribute('disabled');
                    document.getElementById('id_btn_continue').removeAttribute('disabled');
                    document.getElementById('id_btn_restart').removeAttribute('disabled');
                }
            }

            function evt_start_exposition(evt) {
                //console.log(evt);
                if (is_clock_running()) {
                    return;
                }
                evt.target.setAttribute('disabled','true');
                start_exposition();
            }

            function evt_start_replica(evt) {
                //console.log(evt);
                if (is_clock_running()) {
                    return;
                }
                evt.target.setAttribute('disabled','true');
                start_replica();
            }

            function evt_start_allusion_replica(evt) {
                //console.log(evt);
                if (is_clock_running()) {
                    return;
                }
                evt.target.setAttribute('disabled','true');
                start_allusion_replica();
            }            