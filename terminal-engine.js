/**
 * ============================================================================
 * STANDALONE POSIX LINUX SHELL & VIRTUAL MACHINE ENGINE (VT-100)
 * ============================================================================
 * An authentic, isolated Linux terminal workstation environment supporting:
 * - Hierarchical Virtual Filesystem (VFS) with persistent browser storage
 * - Shell Scripting Engine: bash script.sh, sh script.sh, ./script.sh
 * - Shell Programming: variables (VAR=val, $VAR), loops (for ... in ...; do ... done),
 *   conditionals (if [ ... ]; then ... else ... fi), pipes (|), redirections (> / >>),
 *   command chaining (; && ||), and arithmetic expansion ($((a + b)))
 * - Complete POSIX Utilities: ls, cd, pwd, cat, touch, mkdir, rm, cp, mv, echo,
 *   grep, head, tail, wc, cut, sort, uniq, tr, sed, awk, base64, md5sum, sha256sum,
 *   chmod, chown, diff, sleep, find, which, tree
 * - System Telemetry: whoami, id, hostname, uname, uptime, date, cal, df, free,
 *   ps, top, kill, env, export, unset, alias, unalias, history
 * - Interactive Runtimes: Python 3 REPL & script runner, Node.js REPL & script runner
 * - In-Terminal Full-Screen Text Editor: nano / vim with live VFS saving
 * - Cyber & Terminal Utilities: neofetch, cmatrix, cowsay, fortune, sl, curl, ping, ifconfig
 * - Autocompletion (Tab), command history (Up/Down arrow), interrupts (Ctrl+C, Ctrl+L)
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.LinuxTerminalEngine = factory();
  }
})(typeof window !== 'undefined' ? window : this, function () {
  'use strict';

  // ==========================================================================
  // 1. Virtual Filesystem (VFS)
  // ==========================================================================
  class VirtualFS {
    constructor() {
      this.storageKey = 'linux_shell_vfs_v3';
      this.fs = this.loadInitialFS();
    }

    loadInitialFS() {
      if (typeof localStorage !== 'undefined') {
        const saved = localStorage.getItem(this.storageKey);
        if (saved) {
          try {
            return JSON.parse(saved);
          } catch (e) {
            console.warn('[VFS] Saved state invalid, resetting to default Linux image.');
          }
        }
      }
      return this.getDefaultFS();
    }

    save() {
      if (typeof localStorage !== 'undefined') {
        try {
          localStorage.setItem(this.storageKey, JSON.stringify(this.fs));
        } catch (e) {}
      }
    }

    reset() {
      this.fs = this.getDefaultFS();
      this.save();
    }

    getDefaultFS() {
      const now = new Date().toISOString();
      return {
        type: 'dir',
        name: '/',
        perms: 'rwxr-xr-x',
        owner: 'root',
        created: now,
        children: {
          bin: {
            type: 'dir',
            name: 'bin',
            perms: 'rwxr-xr-x',
            owner: 'root',
            created: now,
            children: {
              bash: { type: 'file', name: 'bash', perms: 'rwxr-xr-x', owner: 'root', size: 1254320, content: '[ELF 64-bit LSB executable, GNU bash 5.2]' },
              sh: { type: 'file', name: 'sh', perms: 'rwxr-xr-x', owner: 'root', size: 1254320, content: '[ELF 64-bit LSB executable, POSIX sh]' },
              python3: { type: 'file', name: 'python3', perms: 'rwxr-xr-x', owner: 'root', size: 5821040, content: '[ELF 64-bit LSB executable, Python 3.12.4]' },
              node: { type: 'file', name: 'node', perms: 'rwxr-xr-x', owner: 'root', size: 48921000, content: '[ELF 64-bit LSB executable, Node.js v20.15.0]' },
              nano: { type: 'file', name: 'nano', perms: 'rwxr-xr-x', owner: 'root', size: 342190, content: '[ELF 64-bit LSB executable, GNU nano 7.2]' },
              vim: { type: 'file', name: 'vim', perms: 'rwxr-xr-x', owner: 'root', size: 3892100, content: '[ELF 64-bit LSB executable, VIM 9.1]' },
              ls: { type: 'file', name: 'ls', perms: 'rwxr-xr-x', owner: 'root', size: 142100, content: '[ELF binary]' },
              cat: { type: 'file', name: 'cat', perms: 'rwxr-xr-x', owner: 'root', size: 43200, content: '[ELF binary]' },
              echo: { type: 'file', name: 'echo', perms: 'rwxr-xr-x', owner: 'root', size: 38200, content: '[ELF binary]' },
              pwd: { type: 'file', name: 'pwd', perms: 'rwxr-xr-x', owner: 'root', size: 35100, content: '[ELF binary]' },
              cd: { type: 'file', name: 'cd', perms: 'rwxr-xr-x', owner: 'root', size: 28400, content: '[Shell builtin]' },
              mkdir: { type: 'file', name: 'mkdir', perms: 'rwxr-xr-x', owner: 'root', size: 52100, content: '[ELF binary]' },
              touch: { type: 'file', name: 'touch', perms: 'rwxr-xr-x', owner: 'root', size: 48900, content: '[ELF binary]' },
              rm: { type: 'file', name: 'rm', perms: 'rwxr-xr-x', owner: 'root', size: 68400, content: '[ELF binary]' },
              cp: { type: 'file', name: 'cp', perms: 'rwxr-xr-x', owner: 'root', size: 154000, content: '[ELF binary]' },
              mv: { type: 'file', name: 'mv', perms: 'rwxr-xr-x', owner: 'root', size: 142000, content: '[ELF binary]' },
              grep: { type: 'file', name: 'grep', perms: 'rwxr-xr-x', owner: 'root', size: 198000, content: '[ELF binary]' },
              head: { type: 'file', name: 'head', perms: 'rwxr-xr-x', owner: 'root', size: 48000, content: '[ELF binary]' },
              tail: { type: 'file', name: 'tail', perms: 'rwxr-xr-x', owner: 'root', size: 56000, content: '[ELF binary]' },
              wc: { type: 'file', name: 'wc', perms: 'rwxr-xr-x', owner: 'root', size: 51200, content: '[ELF binary]' },
              cut: { type: 'file', name: 'cut', perms: 'rwxr-xr-x', owner: 'root', size: 46200, content: '[ELF binary]' },
              sort: { type: 'file', name: 'sort', perms: 'rwxr-xr-x', owner: 'root', size: 98200, content: '[ELF binary]' },
              uniq: { type: 'file', name: 'uniq', perms: 'rwxr-xr-x', owner: 'root', size: 42100, content: '[ELF binary]' },
              tr: { type: 'file', name: 'tr', perms: 'rwxr-xr-x', owner: 'root', size: 39400, content: '[ELF binary]' },
              sed: { type: 'file', name: 'sed', perms: 'rwxr-xr-x', owner: 'root', size: 182400, content: '[ELF binary]' },
              awk: { type: 'file', name: 'awk', perms: 'rwxr-xr-x', owner: 'root', size: 214000, content: '[ELF binary]' },
              base64: { type: 'file', name: 'base64', perms: 'rwxr-xr-x', owner: 'root', size: 38200, content: '[ELF binary]' },
              md5sum: { type: 'file', name: 'md5sum', perms: 'rwxr-xr-x', owner: 'root', size: 41200, content: '[ELF binary]' },
              sha256sum: { type: 'file', name: 'sha256sum', perms: 'rwxr-xr-x', owner: 'root', size: 43800, content: '[ELF binary]' },
              chmod: { type: 'file', name: 'chmod', perms: 'rwxr-xr-x', owner: 'root', size: 58200, content: '[ELF binary]' },
              chown: { type: 'file', name: 'chown', perms: 'rwxr-xr-x', owner: 'root', size: 61400, content: '[ELF binary]' },
              diff: { type: 'file', name: 'diff', perms: 'rwxr-xr-x', owner: 'root', size: 164000, content: '[ELF binary]' },
              find: { type: 'file', name: 'find', perms: 'rwxr-xr-x', owner: 'root', size: 142000, content: '[ELF binary]' },
              tree: { type: 'file', name: 'tree', perms: 'rwxr-xr-x', owner: 'root', size: 67200, content: '[ELF binary]' },
              which: { type: 'file', name: 'which', perms: 'rwxr-xr-x', owner: 'root', size: 31200, content: '[ELF binary]' },
              neofetch: { type: 'file', name: 'neofetch', perms: 'rwxr-xr-x', owner: 'root', size: 128900, content: '#!/usr/bin/env bash\n# neofetch CLI' },
              cmatrix: { type: 'file', name: 'cmatrix', perms: 'rwxr-xr-x', owner: 'root', size: 42100, content: '[ELF binary]' }
            }
          },
          etc: {
            type: 'dir',
            name: 'etc',
            perms: 'rwxr-xr-x',
            owner: 'root',
            created: now,
            children: {
              hostname: {
                type: 'file',
                name: 'hostname',
                perms: 'rw-r--r--',
                owner: 'root',
                size: 9,
                content: 'linux-vm\n'
              },
              'os-release': {
                type: 'file',
                name: 'os-release',
                perms: 'rw-r--r--',
                owner: 'root',
                size: 240,
                content: 'NAME="Linux POSIX VM"\nPRETTY_NAME="Linux POSIX Workstation 2026.11 LTS (x86_64)"\nID=linux\nID_LIKE=arch\nBUILD_ID=rolling\nANSI_COLOR="0;36"\nHOME_URL="https://kernel.org"\n'
              },
              passwd: {
                type: 'file',
                name: 'passwd',
                perms: 'rw-r--r--',
                owner: 'root',
                size: 160,
                content: 'root:x:0:0:root:/root:/bin/bash\nuser:x:1000:1000:Linux Shell User,,,:/home/user:/bin/bash\nnobody:x:65534:65534:nobody:/nonexistent:/usr/sbin/nologin\n'
              },
              motd: {
                type: 'file',
                name: 'motd',
                perms: 'rw-r--r--',
                owner: 'root',
                size: 320,
                content: '========================================================================\n🐧 LINUX POSIX SHELL & SCRIPTING ENVIRONMENT (x86_64)\nKernel: 6.12.4-generic #1 SMP PREEMPT_DYNAMIC\nHardware: Intel Core i9-14900K (24 cores) | 32GB RAM | NVMe SSD\nSystem Status: READY FOR SHELL PROGRAMMING AND POSIX ROUTINES.\nType "help" to review installed routines or "cat welcome.txt".\n========================================================================\n'
              }
            }
          },
          proc: {
            type: 'dir',
            name: 'proc',
            perms: 'r-xr-xr-x',
            owner: 'root',
            created: now,
            children: {
              cpuinfo: {
                type: 'file',
                name: 'cpuinfo',
                perms: 'r--r--r--',
                owner: 'root',
                size: 380,
                content: 'processor\t: 0\nvendor_id\t: GenuineIntel\ncpu family\t: 6\nmodel\t\t: 183\nmodel name\t: Intel(R) Core(TM) i9-14900K CPU @ 3.20GHz\ncpu cores\t: 24\nflags\t\t: fpu vme de pse tsc msr pae mce cx8 apic sep syscall nx mmx fxsr sse sse2 avx avx2\n'
              },
              meminfo: {
                type: 'file',
                name: 'meminfo',
                perms: 'r--r--r--',
                owner: 'root',
                size: 210,
                content: 'MemTotal:       32840520 kB\nMemFree:        21458920 kB\nMemAvailable:   27914320 kB\nBuffers:         1048576 kB\nCached:          6291456 kB\nSwapTotal:      16777216 kB\nSwapFree:       16777216 kB\n'
              },
              version: {
                type: 'file',
                name: 'version',
                perms: 'r--r--r--',
                owner: 'root',
                size: 110,
                content: 'Linux version 6.12.4-generic (gcc version 14.1.1) #1 SMP PREEMPT_DYNAMIC\n'
              }
            }
          },
          tmp: {
            type: 'dir',
            name: 'tmp',
            perms: 'rwxrwxrwt',
            owner: 'root',
            created: now,
            children: {}
          },
          var: {
            type: 'dir',
            name: 'var',
            perms: 'rwxr-xr-x',
            owner: 'root',
            created: now,
            children: {
              log: {
                type: 'dir',
                name: 'log',
                perms: 'rwxr-xr-x',
                owner: 'root',
                created: now,
                children: {
                  syslog: {
                    type: 'file',
                    name: 'syslog',
                    perms: 'rw-r--r--',
                    owner: 'root',
                    size: 380,
                    content: 'systemd[1]: Started Daily apt upgrade and clean activities.\nkernel: [   14.218902] e1000e: eth0 NIC Link is Up 1000 Mbps Full Duplex\nsyslogd: system operational.\n'
                  }
                }
              }
            }
          },
          home: {
            type: 'dir',
            name: 'home',
            perms: 'rwxr-xr-x',
            owner: 'root',
            created: now,
            children: {
              user: {
                type: 'dir',
                name: 'user',
                perms: 'rwxr-xr-x',
                owner: 'user',
                created: now,
                children: {
                  '.bashrc': {
                    type: 'file',
                    name: '.bashrc',
                    perms: 'rw-r--r--',
                    owner: 'user',
                    size: 280,
                    content: '# ~/.bashrc: executed by bash for non-login shells.\nexport PS1="\\u@\\h:\\w\\$ "\nexport PATH="/bin:/usr/bin:$HOME/scripts"\nalias ll="ls -la"\nalias la="ls -a"\nalias py="python3"\n'
                  },
                  'welcome.txt': {
                    type: 'file',
                    name: 'welcome.txt',
                    perms: 'rw-r--r--',
                    owner: 'user',
                    size: 1100,
                    content: '========================================================================\n🐧 WELCOME TO THE DEDICATED LINUX POSIX SHELL & SCRIPTING ENVIRONMENT\n========================================================================\nThis workstation is an isolated Linux terminal virtual machine designed for\nshell scripting, POSIX command pipelines, and programming runtimes.\n\nCore Features:\n  • Shell Scripting:   bash scripts/hello.sh   or   ./scripts/loop_demo.sh\n  • Text Editor:       nano scripts/test.sh    (Ctrl+O save, Ctrl+X exit)\n  • Stream Pipelines:  cat data/users.csv | grep Engineer | cut -d\',\' -f2,3 | sort\n  • Script Variables:  NAME="World"; echo "Hello, $NAME"\n  • Control Flow:      for i in 1 2 3; do echo "Step $i"; done\n  • Conditionals:      if [ "$USER" = "user" ]; then echo "Granted"; fi\n  • Python & Node.js:  python3 src/main.py  or  node src/server.js\n  • System Telemetry:  neofetch, ps aux, uname -a, top, free -m, df -h\n  • Cyber Tools:       cmatrix, cowsay, fortune, sl, curl, ping\n\nExplore the filesystem with "ls -la" or view command manuals with "man <cmd>".\n========================================================================\n'
                  },
                  scripts: {
                    type: 'dir',
                    name: 'scripts',
                    perms: 'rwxr-xr-x',
                    owner: 'user',
                    created: now,
                    children: {
                      'hello.sh': {
                        type: 'file',
                        name: 'hello.sh',
                        perms: 'rwxr-xr-x',
                        owner: 'user',
                        size: 320,
                        content: '#!/bin/bash\n# Basic Shell Scripting Demo\nAUTHOR="Linux Shell Programmer"\nSHELL_VER="GNU bash 5.2"\n\necho "======================================"\necho "Greetings from $AUTHOR!"\necho "Running on: $SHELL_VER"\necho "Working Directory: $PWD"\necho "Script executed successfully."\necho "======================================"\n'
                      },
                      'loop_demo.sh': {
                        type: 'file',
                        name: 'loop_demo.sh',
                        perms: 'rwxr-xr-x',
                        owner: 'user',
                        size: 420,
                        content: '#!/bin/bash\n# Demonstration of For Loops and Iteration\necho "=== For Loop Step Counter ==="\nfor i in 1 2 3 4 5; do\n  echo "  [Batch Process] Step $i of 5 complete."\ndone\n\necho ""\necho "=== Iterating Over Parameter List ==="\nfor component in kernel vfs scheduler parser shell_repl; do\n  echo "  • Subsystem initialized: $component"\ndone\necho "All loop iterations finished successfully."\n'
                      },
                      'sys_monitor.sh': {
                        type: 'file',
                        name: 'sys_monitor.sh',
                        perms: 'rwxr-xr-x',
                        owner: 'user',
                        size: 440,
                        content: '#!/bin/bash\n# Linux System Diagnostic Telemetry\necho "============================================="\necho "         SYSTEM DIAGNOSTIC TELEMETRY         "\necho "============================================="\necho "Hostname: $(cat /etc/hostname)"\necho "Active User: $(whoami)"\necho "Uptime: $(uptime)"\necho ""\necho "--- Memory Subsystem ---"\nfree -m\necho ""\necho "--- Filesystem Usage ---"\ndf -h\necho ""\necho "--- Active Process Table ---"\nps aux\necho "============================================="\n'
                      },
                      'calc.sh': {
                        type: 'file',
                        name: 'calc.sh',
                        perms: 'rwxr-xr-x',
                        owner: 'user',
                        size: 380,
                        content: '#!/bin/bash\n# Arithmetic and Variable Evaluation Demo\nA=25\nB=14\nSUM=$((A + B))\nDIFF=$((A - B))\nPROD=$((A * B))\n\necho "=== Arithmetic Evaluation Engine ==="\necho "Operand A: $A"\necho "Operand B: $B"\necho "Sum (A + B): $SUM"\necho "Difference (A - B): $DIFF"\necho "Product (A * B): $PROD"\necho "Arithmetic completed."\n'
                      },
                      'text_pipeline.sh': {
                        type: 'file',
                        name: 'text_pipeline.sh',
                        perms: 'rwxr-xr-x',
                        owner: 'user',
                        size: 360,
                        content: '#!/bin/bash\n# Text stream processing with pipes and grep\necho "=== Processing data/users.csv ==="\necho "Engineers sorted alphabetically:"\ncat data/users.csv | grep "Engineer" | cut -d\',\' -f2,3 | sort\n\necho ""\necho "Total active records count:"\ncat data/users.csv | grep "active" | wc -l\n'
                      }
                    }
                  },
                  src: {
                    type: 'dir',
                    name: 'src',
                    perms: 'rwxr-xr-x',
                    owner: 'user',
                    created: now,
                    children: {
                      'main.py': {
                        type: 'file',
                        name: 'main.py',
                        perms: 'rwxr-xr-x',
                        owner: 'user',
                        size: 380,
                        content: '# Python 3 Script in Linux VM\ndef fibonacci(n):\n    a, b = 0, 1\n    seq = []\n    for _ in range(n):\n        seq.append(a)\n        a, b = b, a + b\n    return seq\n\nprint("Executing Python 3 Runtime...")\nprint("First 10 Fibonacci numbers:", fibonacci(10))\nprint("Calculated squares:", [x*x for x in range(1, 8)])\n'
                      },
                      'server.js': {
                        type: 'file',
                        name: 'server.js',
                        perms: 'rwxr-xr-x',
                        owner: 'user',
                        size: 320,
                        content: '// Node.js Script in Linux VM\nconst system = {\n  environment: "Linux POSIX VM",\n  node_version: "v20.15.0",\n  architecture: "x86_64",\n  memory: "32GB RAM",\n  capabilities: ["VFS", "Pipes", "REPL", "Script Runner"]\n};\nconsole.log(JSON.stringify(system, null, 2));\n'
                      }
                    }
                  },
                  data: {
                    type: 'dir',
                    name: 'data',
                    perms: 'rwxr-xr-x',
                    owner: 'user',
                    created: now,
                    children: {
                      'users.csv': {
                        type: 'file',
                        name: 'users.csv',
                        perms: 'rw-r--r--',
                        owner: 'user',
                        size: 360,
                        content: 'id,name,role,department,status\n1,Alice Vance,Systems Engineer,Infrastructure,active\n2,Bob Stone,Full-Stack Architect,Core,active\n3,Charlie Day,DevOps Specialist,Platform,active\n4,Diana Prince,Security Analyst,SecOps,active\n5,Edward Nygma,Database Admin,Storage,inactive\n6,Fiona Gallagher,Frontend Developer,UI/UX,active\n7,George Clark,Backend Engineer,Core,active\n'
                      },
                      'syslog.log': {
                        type: 'file',
                        name: 'syslog.log',
                        perms: 'rw-r--r--',
                        owner: 'user',
                        size: 340,
                        content: 'Nov 17 21:00:01 linux-vm systemd[1]: Starting Daily Maintenance...\nNov 17 21:00:03 linux-vm kernel: [ 12.421098] eth0: Link is Up - 1000Mbps\nNov 17 21:00:05 linux-vm sshd[1420]: Server listening on 0.0.0.0 port 22.\nNov 17 21:00:20 linux-vm systemd[1]: Startup finished in 1.482s.\n'
                      }
                    }
                  }
                }
              }
            }
          }
        }
      };
    }

    normalizePath(pathStr, cwd = '/home/user') {
      if (!pathStr || pathStr === '.') return cwd;
      if (pathStr === '~') return '/home/user';
      if (pathStr.startsWith('~/')) pathStr = '/home/user/' + pathStr.slice(2);

      let absolute = pathStr.startsWith('/') ? pathStr : `${cwd}/${pathStr}`;
      const segments = absolute.split('/').filter(Boolean);
      const stack = [];

      for (const seg of segments) {
        if (seg === '.') continue;
        if (seg === '..') {
          if (stack.length > 0) stack.pop();
        } else {
          stack.push(seg);
        }
      }

      return '/' + stack.join('/');
    }

    getNode(pathStr, cwd = '/home/user') {
      const norm = this.normalizePath(pathStr, cwd);
      if (norm === '/') return this.fs;

      const parts = norm.split('/').filter(Boolean);
      let curr = this.fs;

      for (const part of parts) {
        if (!curr || curr.type !== 'dir' || !curr.children) return null;
        curr = curr.children[part];
        if (!curr) return null;
      }

      return curr;
    }

    getParentNode(pathStr, cwd = '/home/user') {
      const norm = this.normalizePath(pathStr, cwd);
      if (norm === '/') return null;
      const parts = norm.split('/').filter(Boolean);
      const childName = parts.pop();
      const parentPath = '/' + parts.join('/');
      const parent = this.getNode(parentPath, cwd);
      return { parent, childName, parentPath };
    }

    createFile(pathStr, content = '', cwd = '/home/user', owner = 'user') {
      const { parent, childName } = this.getParentNode(pathStr, cwd);
      if (!parent || parent.type !== 'dir') return { success: false, error: 'No such directory' };

      const now = new Date().toISOString();
      parent.children[childName] = {
        type: 'file',
        name: childName,
        perms: 'rw-r--r--',
        owner,
        size: content.length,
        created: now,
        content
      };
      this.save();
      return { success: true };
    }

    createDir(pathStr, cwd = '/home/user', owner = 'user') {
      const { parent, childName } = this.getParentNode(pathStr, cwd);
      if (!parent || parent.type !== 'dir') return { success: false, error: 'No such parent directory' };
      if (parent.children[childName]) return { success: false, error: 'File or directory already exists' };

      const now = new Date().toISOString();
      parent.children[childName] = {
        type: 'dir',
        name: childName,
        perms: 'rwxr-xr-x',
        owner,
        created: now,
        children: {}
      };
      this.save();
      return { success: true };
    }

    removeNode(pathStr, cwd = '/home/user', recursive = false) {
      const norm = this.normalizePath(pathStr, cwd);
      if (norm === '/' || norm === '/bin' || norm === '/etc') {
        return { success: false, error: 'Cannot remove system root or protected directory' };
      }

      const { parent, childName } = this.getParentNode(norm, cwd);
      if (!parent || !parent.children[childName]) {
        return { success: false, error: 'No such file or directory' };
      }

      const target = parent.children[childName];
      if (target.type === 'dir' && Object.keys(target.children).length > 0 && !recursive) {
        return { success: false, error: 'Directory not empty (use rm -r or -rf)' };
      }

      delete parent.children[childName];
      this.save();
      return { success: true };
    }
  }

  // ==========================================================================
  // 2. Linux Terminal Virtual Machine (VT-100 Shell)
  // ==========================================================================
  class LinuxTerminalVM {
    constructor(options = {}) {
      this.vfs = new VirtualFS();
      this.user = 'user';
      this.hostname = 'linux-vm';
      this.cwd = '/home/user';
      this.previousCwd = '/home/user';
      this.history = [];
      this.historyIndex = -1;
      this.lastExitCode = 0;

      // Load persistent history
      try {
        if (typeof sessionStorage !== 'undefined') {
          const savedHistory = sessionStorage.getItem('linux_cmd_history');
          if (savedHistory) this.history = JSON.parse(savedHistory);
        }
      } catch (e) {}

      // Built-in aliases and environment variables
      this.aliases = {
        ll: 'ls -la',
        la: 'ls -a',
        cls: 'clear',
        python: 'python3',
        py: 'python3',
        js: 'node'
      };
      this.env = {
        USER: 'user',
        HOME: '/home/user',
        SHELL: '/bin/bash',
        TERM: 'xterm-256color',
        PATH: '/bin:/usr/bin:/home/user/scripts',
        PWD: '/home/user',
        LANG: 'en_US.UTF-8',
        EDITOR: 'nano'
      };

      // Execution state
      this.mode = 'shell'; // 'shell' | 'python_repl' | 'node_repl' | 'cmatrix' | 'nano'
      this.pythonScope = {};
      this.cmatrixInterval = null;
      this.nanoFile = null;

      // DOM Elements
      this.outputEl = options.outputEl || (typeof document !== 'undefined' ? document.getElementById('terminalOutput') : null);
      this.inputEl = options.inputEl || (typeof document !== 'undefined' ? document.getElementById('terminalInput') : null);
      this.promptEl = options.promptEl || (typeof document !== 'undefined' ? document.querySelector('.term-prompt') : null);
      this.screenEl = options.screenEl || (typeof document !== 'undefined' ? document.getElementById('terminalScreen') : null);

      this.init();
    }

    init() {
      this.updatePrompt();
      this.bindInputEvents();
      this.bindQuickButtons();
    }

    getPromptText() {
      if (this.mode === 'python_repl') return '>>> ';
      if (this.mode === 'node_repl') return '> ';
      const displayPath = this.cwd === '/home/user' ? '~' : (this.cwd.startsWith('/home/user/') ? '~' + this.cwd.slice(10) : this.cwd);
      const symbol = this.user === 'root' ? '#' : '$';
      return `${this.user}@${this.hostname}:${displayPath}${symbol} `;
    }

    updatePrompt() {
      if (this.promptEl) {
        this.promptEl.textContent = this.getPromptText();
        if (this.user === 'root') {
          this.promptEl.style.color = '#ef4444';
        } else {
          this.promptEl.style.color = '#10b981';
        }
      }
    }

    bindInputEvents() {
      if (!this.inputEl || typeof this.inputEl.addEventListener !== 'function') return;

      this.inputEl.addEventListener('keydown', (e) => {
        // Tab autocompletion
        if (e.key === 'Tab') {
          e.preventDefault();
          this.handleTabCompletion();
          return;
        }

        // Command History: ArrowUp / ArrowDown
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (this.history.length === 0) return;
          if (this.historyIndex === -1) {
            this.historyIndex = this.history.length - 1;
          } else if (this.historyIndex > 0) {
            this.historyIndex--;
          }
          this.inputEl.value = this.history[this.historyIndex] || '';
          return;
        }

        if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (this.historyIndex !== -1) {
            if (this.historyIndex < this.history.length - 1) {
              this.historyIndex++;
              this.inputEl.value = this.history[this.historyIndex];
            } else {
              this.historyIndex = -1;
              this.inputEl.value = '';
            }
          }
          return;
        }

        // Ctrl+C (Interrupt)
        if (e.ctrlKey && e.key.toLowerCase() === 'c') {
          e.preventDefault();
          if (this.mode === 'cmatrix') {
            this.stopCMatrix();
            return;
          }
          if (this.mode === 'python_repl' || this.mode === 'node_repl') {
            this.appendLine(`^C`, 'term-dim');
            this.exitRepl();
            return;
          }
          this.appendLine(`${this.getPromptText()}${this.inputEl.value}^C`, 'term-dim');
          this.inputEl.value = '';
          return;
        }

        // Ctrl+L (Clear screen)
        if (e.ctrlKey && e.key.toLowerCase() === 'l') {
          e.preventDefault();
          this.clearScreen();
          return;
        }

        // Enter (Execute)
        if (e.key === 'Enter') {
          const rawInput = this.inputEl.value;
          this.inputEl.value = '';
          this.executeInput(rawInput);
        }
      });
    }

    bindQuickButtons() {
      if (typeof document === 'undefined' || !document.querySelectorAll) return;
      document.querySelectorAll('.term-pill-btn, .cmd-pill').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const cmd = btn.getAttribute('data-cmd');
          if (cmd) {
            this.executeInput(cmd);
            if (this.inputEl) this.inputEl.focus();
          }
        });
      });
    }

    handleTabCompletion() {
      const val = this.inputEl.value;
      const parts = val.split(' ');
      const currentToken = parts[parts.length - 1];

      if (parts.length === 1) {
        const binDir = this.vfs.getNode('/bin');
        const commands = [
          ...Object.keys(binDir?.children || {}),
          ...Object.keys(this.aliases),
          'help', 'man', 'clear', 'exit', 'whoami', 'uname', 'uptime', 'neofetch',
          'cmatrix', 'top', 'ps', 'free', 'df', 'date', 'cal', 'history',
          'python3', 'node', 'nano', 'vim', 'curl', 'ping', 'cowsay', 'fortune'
        ];
        const uniqueCmds = Array.from(new Set(commands));
        const matches = uniqueCmds.filter(c => c.startsWith(currentToken));

        if (matches.length === 1) {
          this.inputEl.value = matches[0] + ' ';
        } else if (matches.length > 1) {
          this.appendLine(`${this.getPromptText()}${val}`, 'cmd-echo');
          this.appendLine(matches.join('  '), 'term-cyan');
        }
        return;
      }

      const currDir = this.vfs.getNode(this.cwd);
      if (!currDir || !currDir.children) return;

      const entries = Object.keys(currDir.children).map(name => {
        const isDir = currDir.children[name].type === 'dir';
        return isDir ? `${name}/` : name;
      });

      const matches = entries.filter(e => e.startsWith(currentToken));
      if (matches.length === 1) {
        parts[parts.length - 1] = matches[0];
        this.inputEl.value = parts.join(' ');
      } else if (matches.length > 1) {
        this.appendLine(`${this.getPromptText()}${val}`, 'cmd-echo');
        this.appendLine(matches.join('  '), 'term-cyan');
      }
    }

    executeInput(raw) {
      const trimmed = raw.trim();
      if (!trimmed) {
        this.appendLine(this.getPromptText(), 'cmd-echo');
        return;
      }

      this.appendLine(`${this.getPromptText()}${raw}`, 'cmd-echo');

      this.history.push(raw);
      this.historyIndex = -1;
      try {
        if (typeof sessionStorage !== 'undefined') {
          sessionStorage.setItem('linux_cmd_history', JSON.stringify(this.history.slice(-100)));
        }
      } catch (e) {}

      if (this.mode === 'python_repl') {
        this.executePythonRepl(trimmed);
        return;
      }

      if (this.mode === 'node_repl') {
        this.executeNodeRepl(trimmed);
        return;
      }

      this.executeCommandLine(trimmed);
    }

    executeCommandLine(cmdLine) {
      // Semicolon chaining
      if (cmdLine.includes(';')) {
        const statements = cmdLine.split(';').map(s => s.trim()).filter(Boolean);
        for (const stmt of statements) {
          this.executeCommandLine(stmt);
        }
        return;
      }

      // Logical AND chaining (&&)
      if (cmdLine.includes('&&')) {
        const statements = cmdLine.split('&&').map(s => s.trim()).filter(Boolean);
        for (const stmt of statements) {
          const res = this.executePipeline(stmt);
          if (res.exitCode !== 0) break;
        }
        return;
      }

      // Logical OR chaining (||)
      if (cmdLine.includes('||')) {
        const statements = cmdLine.split('||').map(s => s.trim()).filter(Boolean);
        for (const stmt of statements) {
          const res = this.executePipeline(stmt);
          if (res.exitCode === 0) break;
        }
        return;
      }

      this.executePipeline(cmdLine);
    }

    executePipeline(cmdLine) {
      let append = false;
      let redirFile = null;
      let cleanCmd = cmdLine;

      if (cmdLine.includes('>>')) {
        const parts = cmdLine.split('>>');
        cleanCmd = parts[0].trim();
        redirFile = parts[1].trim();
        append = true;
      } else if (cmdLine.includes('>')) {
        const parts = cmdLine.split('>');
        cleanCmd = parts[0].trim();
        redirFile = parts[1].trim();
        append = false;
      }

      if (cleanCmd.includes('|')) {
        const pipeSegments = cleanCmd.split('|').map(s => s.trim()).filter(Boolean);
        let pipeInput = '';
        let lastExit = 0;

        for (let i = 0; i < pipeSegments.length; i++) {
          const segResult = this.runSingleCommand(pipeSegments[i], pipeInput);
          pipeInput = segResult.stdout || '';
          lastExit = segResult.exitCode || 0;
          if (segResult.stderr) {
            this.appendLine(segResult.stderr, 'term-error');
          }
        }

        this.lastExitCode = lastExit;
        if (redirFile) {
          this.writeRedirection(redirFile, pipeInput, append);
        } else if (pipeInput) {
          this.appendLine(pipeInput);
        }
        return { exitCode: lastExit };
      }

      const result = this.runSingleCommand(cleanCmd, '');
      this.lastExitCode = result.exitCode || 0;

      if (redirFile) {
        const output = result.stdout + (result.stderr ? '\n' + result.stderr : '');
        this.writeRedirection(redirFile, output, append);
      } else {
        if (result.stdout) this.appendLine(result.stdout);
        if (result.stderr) this.appendLine(result.stderr, 'term-error');
      }
      return { exitCode: result.exitCode || 0 };
    }

    writeRedirection(filename, content, append = false) {
      filename = filename.replace(/^["']|["']$/g, '');
      const existing = this.vfs.getNode(filename, this.cwd);
      if (existing) {
        if (existing.type === 'dir') {
          this.appendLine(`bash: ${filename}: Is a directory`, 'term-error');
          return;
        }
        existing.content = append ? existing.content + content : content;
        existing.size = existing.content.length;
        this.vfs.save();
      } else {
        this.vfs.createFile(filename, content, this.cwd, this.user);
      }
    }

    runSingleCommand(cmdStr, stdin = '') {
      // Direct variable assignment: VAR=val or VAR=$((expr)) or VAR="quoted val"
      const assignMatch = cmdStr.match(/^([a-zA-Z_][a-zA-Z0-9_]*)=(.*)$/);
      if (assignMatch && !cmdStr.startsWith('./') && !cmdStr.startsWith('/')) {
        const varName = assignMatch[1];
        let rawVal = assignMatch[2].trim().replace(/^["']|["']$/g, '');
        rawVal = this.expandVariables(rawVal);
        this.env[varName] = rawVal;
        return { stdout: '', stderr: '', exitCode: 0 };
      }

      let tokens = this.tokenize(cmdStr);
      if (tokens.length === 0) return { stdout: '', stderr: '', exitCode: 0 };

      // Variable expansion: $VAR, ${VAR}, $((...))
      tokens = tokens.map(tok => this.expandVariables(tok));

      let bin = tokens[0];
      if (this.aliases[bin]) {
        const aliasTokens = this.tokenize(this.aliases[bin]);
        tokens = [...aliasTokens, ...tokens.slice(1)];
        bin = tokens[0];
      }

      const args = tokens.slice(1);

      switch (bin) {
        case 'pwd':
          return { stdout: this.cwd, stderr: '', exitCode: 0 };

        case 'whoami':
          return { stdout: this.user, stderr: '', exitCode: 0 };

        case 'id':
          return { stdout: `uid=1000(${this.user}) gid=1000(${this.user}) groups=1000(${this.user}),27(sudo),100(users)`, stderr: '', exitCode: 0 };

        case 'hostname':
          return { stdout: this.hostname, stderr: '', exitCode: 0 };

        case 'uname':
          return this.cmdUname(args);

        case 'uptime':
          return this.cmdUptime();

        case 'date':
          return { stdout: new Date().toString(), stderr: '', exitCode: 0 };

        case 'cal':
          return this.cmdCal();

        case 'cd':
          return this.cmdCd(args[0]);

        case 'ls':
          return this.cmdLs(args);

        case 'cat':
          return this.cmdCat(args, stdin);

        case 'touch':
          return this.cmdTouch(args);

        case 'mkdir':
          return this.cmdMkdir(args);

        case 'rm':
          return this.cmdRm(args);

        case 'cp':
          return this.cmdCp(args);

        case 'mv':
          return this.cmdMv(args);

        case 'echo':
          return this.cmdEcho(args);

        case 'grep':
          return this.cmdGrep(args, stdin);

        case 'head':
          return this.cmdHead(args, stdin);

        case 'tail':
          return this.cmdTail(args, stdin);

        case 'wc':
          return this.cmdWc(args, stdin);

        case 'cut':
          return this.cmdCut(args, stdin);

        case 'sort':
          return this.cmdSort(args, stdin);

        case 'uniq':
          return this.cmdUniq(args, stdin);

        case 'tr':
          return this.cmdTr(args, stdin);

        case 'sed':
          return this.cmdSed(args, stdin);

        case 'awk':
          return this.cmdAwk(args, stdin);

        case 'base64':
          return this.cmdBase64(args, stdin);

        case 'md5sum':
          return this.cmdMd5sum(args, stdin);

        case 'sha256sum':
          return this.cmdSha256sum(args, stdin);

        case 'chmod':
          return this.cmdChmod(args);

        case 'chown':
          return this.cmdChown(args);

        case 'diff':
          return this.cmdDiff(args);

        case 'find':
          return this.cmdFind(args);

        case 'tree':
          return this.cmdTree(args[0]);

        case 'which':
          return this.cmdWhich(args[0]);

        case 'df':
          return { stdout: 'Filesystem     1K-blocks      Used Available Use% Mounted on\n/dev/nvme0n1p2 959857240 214589200 745268040  23% /\ntmpfs           16420260         0  16420260   0% /dev/shm\n/dev/nvme0n1p1   1046512     89200    957312   9% /boot', stderr: '', exitCode: 0 };

        case 'free':
          return this.cmdFree(args);

        case 'ps':
          return this.cmdPs(args);

        case 'top':
        case 'htop':
          return this.cmdTop();

        case 'kill':
          return { stdout: `kill: process ${args[0] || '1'} terminated`, stderr: '', exitCode: 0 };

        case 'env':
        case 'printenv':
          return { stdout: Object.entries(this.env).map(([k, v]) => `${k}=${v}`).join('\n'), stderr: '', exitCode: 0 };

        case 'export':
          return this.cmdExport(args);

        case 'unset':
          if (args[0]) delete this.env[args[0]];
          return { stdout: '', stderr: '', exitCode: 0 };

        case 'alias':
          return this.cmdAlias(args);

        case 'unalias':
          if (args[0]) delete this.aliases[args[0]];
          return { stdout: '', stderr: '', exitCode: 0 };

        case 'history':
          return this.cmdHistory(args);

        case 'clear':
        case 'cls':
          this.clearScreen();
          return { stdout: '', stderr: '', exitCode: 0 };

        case 'reset':
          this.resetFS();
          this.clearScreen();
          return { stdout: '[SYSTEM] Virtual Filesystem restored to factory Linux image.\n', stderr: '', exitCode: 0 };

        case 'sleep':
          return { stdout: '', stderr: '', exitCode: 0 };

        case 'test':
        case '[':
          return this.cmdTest(args);

        case 'true':
          return { stdout: '', stderr: '', exitCode: 0 };

        case 'false':
          return { stdout: '', stderr: '', exitCode: 1 };

        case 'neofetch':
          return this.cmdNeofetch();

        case 'cmatrix':
          this.startCMatrix();
          return { stdout: '', stderr: '', exitCode: 0 };

        case 'cowsay':
          return this.cmdCowsay(args.join(' ') || 'Linux POSIX Shell Ready');

        case 'fortune':
          return this.cmdFortune();

        case 'sl':
          return this.cmdSl();

        case 'curl':
          return this.cmdCurl(args);

        case 'ping':
          return this.cmdPing(args);

        case 'ifconfig':
        case 'ip':
          return this.cmdIfconfig();

        case 'python3':
        case 'python':
          return this.cmdPython(args);

        case 'node':
        case 'js':
          return this.cmdNode(args);

        case 'bash':
        case 'sh':
          return this.cmdBash(args);

        case 'source':
        case '.':
          return this.cmdSource(args);

        case 'nano':
        case 'vim':
          this.openNanoEditor(args[0]);
          return { stdout: '', stderr: '', exitCode: 0 };

        case 'sudo':
          return this.cmdSudo(args);

        case 'exit':
          if (this.user === 'root') {
            this.user = 'user';
            this.env.USER = 'user';
            this.updatePrompt();
            return { stdout: 'Exited root session. Returned to standard user.', stderr: '', exitCode: 0 };
          }
          return { stdout: 'exit: session active (type "clear" or close tab to terminate)', stderr: '', exitCode: 0 };

        case 'help':
          return this.cmdHelp();

        case 'man':
          return this.cmdMan(args[0]);

        default:
          // Direct execution of script file: ./script.sh or scripts/hello.sh
          if (bin.startsWith('./') || bin.endsWith('.sh') || bin.endsWith('.py') || bin.endsWith('.js')) {
            return this.cmdExecuteScriptFile(bin, args);
          }
          return { stdout: '', stderr: `bash: ${bin}: command not found. Type "help" for available commands.`, exitCode: 127 };
      }
    }

    // ========================================================================
    // Command Implementations
    // ========================================================================
    cmdCd(target) {
      if (!target || target === '~') {
        this.previousCwd = this.cwd;
        this.cwd = '/home/user';
        this.env.PWD = this.cwd;
        this.updatePrompt();
        return { stdout: '', stderr: '', exitCode: 0 };
      }

      if (target === '-') {
        const tmp = this.cwd;
        this.cwd = this.previousCwd;
        this.previousCwd = tmp;
        this.env.PWD = this.cwd;
        this.updatePrompt();
        return { stdout: this.cwd, stderr: '', exitCode: 0 };
      }

      const resolved = this.vfs.normalizePath(target, this.cwd);
      const node = this.vfs.getNode(resolved);
      if (!node) {
        return { stdout: '', stderr: `bash: cd: ${target}: No such file or directory`, exitCode: 1 };
      }
      if (node.type !== 'dir') {
        return { stdout: '', stderr: `bash: cd: ${target}: Not a directory`, exitCode: 1 };
      }

      this.previousCwd = this.cwd;
      this.cwd = resolved;
      this.env.PWD = this.cwd;
      this.updatePrompt();
      return { stdout: '', stderr: '', exitCode: 0 };
    }

    cmdLs(args) {
      let showAll = false;
      let longFormat = false;
      let targetPath = this.cwd;

      for (const arg of args) {
        if (arg.startsWith('-')) {
          if (arg.includes('a')) showAll = true;
          if (arg.includes('l')) longFormat = true;
        } else {
          targetPath = arg;
        }
      }

      const node = this.vfs.getNode(targetPath, this.cwd);
      if (!node) return { stdout: '', stderr: `ls: cannot access '${targetPath}': No such file or directory`, exitCode: 2 };

      if (node.type === 'file') {
        if (longFormat) {
          return { stdout: `${node.perms} 1 ${node.owner} ${node.owner} ${String(node.size || 0).padStart(7)} ${this.formatDate(node.created)} ${node.name}`, stderr: '', exitCode: 0 };
        }
        return { stdout: node.name, stderr: '', exitCode: 0 };
      }

      const children = Object.values(node.children || {});
      const items = [];

      if (showAll) {
        items.push({ name: '.', type: 'dir', perms: 'rwxr-xr-x', owner: node.owner, size: 4096, created: node.created });
        items.push({ name: '..', type: 'dir', perms: 'rwxr-xr-x', owner: node.owner, size: 4096, created: node.created });
      }

      for (const child of children) {
        if (!showAll && child.name.startsWith('.')) continue;
        items.push(child);
      }

      items.sort((a, b) => a.name.localeCompare(b.name));

      if (longFormat) {
        const lines = items.map(it => {
          const typePrefix = it.type === 'dir' ? 'd' : '-';
          const perms = `${typePrefix}${it.perms.slice(1)}`;
          const size = String(it.size || (it.type === 'dir' ? 4096 : 0)).padStart(6);
          const dateStr = this.formatDate(it.created);
          const colorName = it.type === 'dir' ? `\x1b[34m${it.name}/\x1b[0m` : (it.perms.includes('x') ? `\x1b[32m${it.name}*\x1b[0m` : it.name);
          return `${perms} 1 ${it.owner} ${it.owner} ${size} ${dateStr} ${colorName}`;
        });
        return { stdout: `total ${items.length * 4}\n` + lines.join('\n'), stderr: '', exitCode: 0 };
      }

      const formatted = items.map(it => {
        if (it.type === 'dir') return `[\x1b[34m${it.name}/\x1b[0m]`;
        if (it.perms.includes('x')) return `\x1b[32m${it.name}*\x1b[0m`;
        return it.name;
      });

      return { stdout: formatted.join('  '), stderr: '', exitCode: 0 };
    }

    cmdCat(args, stdin = '') {
      if (args.length === 0) {
        return { stdout: stdin, stderr: '', exitCode: 0 };
      }

      const outputs = [];
      let errs = [];
      for (const file of args) {
        const node = this.vfs.getNode(file, this.cwd);
        if (!node) {
          errs.push(`cat: ${file}: No such file or directory`);
          continue;
        }
        if (node.type === 'dir') {
          errs.push(`cat: ${file}: Is a directory`);
          continue;
        }
        outputs.push(node.content || '');
      }
      return { stdout: outputs.join('\n'), stderr: errs.join('\n'), exitCode: errs.length > 0 ? 1 : 0 };
    }

    cmdTouch(args) {
      if (args.length === 0) return { stdout: '', stderr: 'touch: missing file operand', exitCode: 1 };
      for (const file of args) {
        const existing = this.vfs.getNode(file, this.cwd);
        if (existing) {
          existing.created = new Date().toISOString();
        } else {
          this.vfs.createFile(file, '', this.cwd, this.user);
        }
      }
      return { stdout: '', stderr: '', exitCode: 0 };
    }

    cmdMkdir(args) {
      const isParents = args.includes('-p');
      const dirs = args.filter(a => !a.startsWith('-'));
      if (dirs.length === 0) return { stdout: '', stderr: 'mkdir: missing operand', exitCode: 1 };

      for (const d of dirs) {
        const res = this.vfs.createDir(d, this.cwd, this.user);
        if (!res.success && !isParents) {
          return { stdout: '', stderr: `mkdir: cannot create directory '${d}': ${res.error}`, exitCode: 1 };
        }
      }
      return { stdout: '', stderr: '', exitCode: 0 };
    }

    cmdRm(args) {
      const recursive = args.includes('-r') || args.includes('-rf') || args.includes('-R');
      const targets = args.filter(a => !a.startsWith('-'));
      if (targets.length === 0) return { stdout: '', stderr: 'rm: missing operand', exitCode: 1 };

      for (const t of targets) {
        const res = this.vfs.removeNode(t, this.cwd, recursive);
        if (!res.success && !args.includes('-f') && !args.includes('-rf')) {
          return { stdout: '', stderr: `rm: cannot remove '${t}': ${res.error}`, exitCode: 1 };
        }
      }
      return { stdout: '', stderr: '', exitCode: 0 };
    }

    cmdCp(args) {
      const nonFlags = args.filter(a => !a.startsWith('-'));
      if (nonFlags.length < 2) return { stdout: '', stderr: 'cp: missing destination file operand', exitCode: 1 };
      const src = nonFlags[0];
      const dst = nonFlags[1];

      const srcNode = this.vfs.getNode(src, this.cwd);
      if (!srcNode) return { stdout: '', stderr: `cp: cannot stat '${src}': No such file or directory`, exitCode: 1 };

      if (srcNode.type === 'file') {
        this.vfs.createFile(dst, srcNode.content || '', this.cwd, this.user);
      }
      return { stdout: '', stderr: '', exitCode: 0 };
    }

    cmdMv(args) {
      const nonFlags = args.filter(a => !a.startsWith('-'));
      if (nonFlags.length < 2) return { stdout: '', stderr: 'mv: missing destination file operand', exitCode: 1 };
      const src = nonFlags[0];
      const dst = nonFlags[1];

      const srcNode = this.vfs.getNode(src, this.cwd);
      if (!srcNode) return { stdout: '', stderr: `mv: cannot stat '${src}': No such file or directory`, exitCode: 1 };

      if (srcNode.type === 'file') {
        this.vfs.createFile(dst, srcNode.content || '', this.cwd, this.user);
        this.vfs.removeNode(src, this.cwd, true);
      }
      return { stdout: '', stderr: '', exitCode: 0 };
    }

    cmdEcho(args) {
      let text = args.join(' ');
      text = text.replace(/\\n/g, '\n').replace(/\\t/g, '\t');
      return { stdout: text, stderr: '', exitCode: 0 };
    }

    cmdGrep(args, stdin = '') {
      let invert = false;
      let ignoreCase = false;
      let countOnly = false;
      let lineNum = false;
      const patterns = [];
      const files = [];

      for (const arg of args) {
        if (arg.startsWith('-')) {
          if (arg.includes('v')) invert = true;
          if (arg.includes('i')) ignoreCase = true;
          if (arg.includes('c')) countOnly = true;
          if (arg.includes('n')) lineNum = true;
        } else if (patterns.length === 0) {
          patterns.push(arg.replace(/^["']|["']$/g, ''));
        } else {
          files.push(arg);
        }
      }

      if (patterns.length === 0) return { stdout: '', stderr: 'grep: missing pattern', exitCode: 2 };

      let textToSearch = stdin;
      if (files.length > 0) {
        const f = files[0];
        const node = this.vfs.getNode(f, this.cwd);
        if (!node) return { stdout: '', stderr: `grep: ${f}: No such file or directory`, exitCode: 2 };
        if (node.type === 'dir') return { stdout: '', stderr: `grep: ${f}: Is a directory`, exitCode: 2 };
        textToSearch = node.content || '';
      }

      const patternStr = patterns[0];
      const lines = textToSearch.split('\n');
      const matched = [];

      let reg;
      try {
        reg = new RegExp(patternStr, ignoreCase ? 'i' : '');
      } catch (e) {
        reg = new RegExp(patternStr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), ignoreCase ? 'i' : '');
      }

      lines.forEach((l, idx) => {
        const isMatch = reg.test(l);
        if ((isMatch && !invert) || (!isMatch && invert)) {
          matched.push(lineNum ? `${idx + 1}:${l}` : l);
        }
      });

      if (countOnly) {
        return { stdout: String(matched.length), stderr: '', exitCode: matched.length > 0 ? 0 : 1 };
      }

      return { stdout: matched.join('\n'), stderr: '', exitCode: matched.length > 0 ? 0 : 1 };
    }

    cmdHead(args, stdin = '') {
      let count = 10;
      const files = [];
      for (let i = 0; i < args.length; i++) {
        if (args[i] === '-n' && args[i + 1]) {
          count = parseInt(args[i + 1], 10) || 10;
          i++;
        } else if (args[i].startsWith('-') && /^-\d+$/.test(args[i])) {
          count = parseInt(args[i].slice(1), 10) || 10;
        } else {
          files.push(args[i]);
        }
      }

      let content = stdin;
      if (files.length > 0) {
        const node = this.vfs.getNode(files[0], this.cwd);
        if (!node) return { stdout: '', stderr: `head: cannot open '${files[0]}': No such file`, exitCode: 1 };
        content = node.content || '';
      }

      const lines = content.split('\n').slice(0, count);
      return { stdout: lines.join('\n'), stderr: '', exitCode: 0 };
    }

    cmdTail(args, stdin = '') {
      let count = 10;
      const files = [];
      for (let i = 0; i < args.length; i++) {
        if (args[i] === '-n' && args[i + 1]) {
          count = parseInt(args[i + 1], 10) || 10;
          i++;
        } else if (args[i].startsWith('-') && /^-\d+$/.test(args[i])) {
          count = parseInt(args[i].slice(1), 10) || 10;
        } else {
          files.push(args[i]);
        }
      }

      let content = stdin;
      if (files.length > 0) {
        const node = this.vfs.getNode(files[0], this.cwd);
        if (!node) return { stdout: '', stderr: `tail: cannot open '${files[0]}': No such file`, exitCode: 1 };
        content = node.content || '';
      }

      const all = content.split('\n');
      const lines = all.slice(Math.max(0, all.length - count));
      return { stdout: lines.join('\n'), stderr: '', exitCode: 0 };
    }

    cmdWc(args, stdin = '') {
      let linesOnly = args.includes('-l');
      let wordsOnly = args.includes('-w');
      let bytesOnly = args.includes('-c');
      const files = args.filter(a => !a.startsWith('-'));

      let content = stdin;
      let label = '';
      if (files.length > 0) {
        const node = this.vfs.getNode(files[0], this.cwd);
        if (!node) return { stdout: '', stderr: `wc: ${files[0]}: No such file or directory`, exitCode: 1 };
        content = node.content || '';
        label = ' ' + files[0];
      }

      const lineCount = content ? content.split('\n').length : 0;
      const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
      const byteCount = content.length;

      if (linesOnly) return { stdout: `${lineCount}${label}`, stderr: '', exitCode: 0 };
      if (wordsOnly) return { stdout: `${wordCount}${label}`, stderr: '', exitCode: 0 };
      if (bytesOnly) return { stdout: `${byteCount}${label}`, stderr: '', exitCode: 0 };

      return { stdout: `  ${lineCount}   ${wordCount}  ${byteCount}${label}`, stderr: '', exitCode: 0 };
    }

    cmdCut(args, stdin = '') {
      let delim = '\t';
      let fields = [1];
      const files = [];

      for (let i = 0; i < args.length; i++) {
        if (args[i] === '-d' && args[i + 1]) {
          delim = args[i + 1];
          i++;
        } else if (args[i].startsWith('-d')) {
          delim = args[i].slice(2);
        } else if (args[i] === '-f' && args[i + 1]) {
          fields = args[i + 1].split(',').map(n => parseInt(n.trim(), 10)).filter(n => !isNaN(n));
          i++;
        } else if (args[i].startsWith('-f')) {
          fields = args[i].slice(2).split(',').map(n => parseInt(n.trim(), 10)).filter(n => !isNaN(n));
        } else if (!args[i].startsWith('-')) {
          files.push(args[i]);
        }
      }

      let content = stdin;
      if (files.length > 0) {
        const node = this.vfs.getNode(files[0], this.cwd);
        if (!node) return { stdout: '', stderr: `cut: ${files[0]}: No such file or directory`, exitCode: 1 };
        content = node.content || '';
      }

      const lines = content.split('\n').map(line => {
        const parts = line.split(delim);
        return fields.map(f => parts[f - 1] !== undefined ? parts[f - 1] : '').join(delim);
      });

      return { stdout: lines.join('\n'), stderr: '', exitCode: 0 };
    }

    cmdSort(args, stdin = '') {
      const reverse = args.includes('-r');
      const numeric = args.includes('-n');
      const unique = args.includes('-u');
      const files = args.filter(a => !a.startsWith('-'));

      let content = stdin;
      if (files.length > 0) {
        const node = this.vfs.getNode(files[0], this.cwd);
        if (!node) return { stdout: '', stderr: `sort: ${files[0]}: No such file or directory`, exitCode: 2 };
        content = node.content || '';
      }

      let lines = content.split('\n').filter(Boolean);
      lines.sort((a, b) => {
        if (numeric) {
          const numA = parseFloat(a) || 0;
          const numB = parseFloat(b) || 0;
          return numA - numB;
        }
        return a.localeCompare(b);
      });

      if (unique) {
        lines = Array.from(new Set(lines));
      }
      if (reverse) {
        lines.reverse();
      }

      return { stdout: lines.join('\n'), stderr: '', exitCode: 0 };
    }

    cmdUniq(args, stdin = '') {
      const count = args.includes('-c');
      const duplicatesOnly = args.includes('-d');
      const files = args.filter(a => !a.startsWith('-'));

      let content = stdin;
      if (files.length > 0) {
        const node = this.vfs.getNode(files[0], this.cwd);
        if (!node) return { stdout: '', stderr: `uniq: ${files[0]}: No such file or directory`, exitCode: 1 };
        content = node.content || '';
      }

      const lines = content.split('\n').filter(Boolean);
      const result = [];
      let i = 0;
      while (i < lines.length) {
        const current = lines[i];
        let rep = 1;
        while (i + 1 < lines.length && lines[i + 1] === current) {
          rep++;
          i++;
        }
        if (duplicatesOnly && rep <= 1) {
          i++;
          continue;
        }
        if (count) {
          result.push(`   ${rep} ${current}`);
        } else {
          result.push(current);
        }
        i++;
      }

      return { stdout: result.join('\n'), stderr: '', exitCode: 0 };
    }

    cmdTr(args, stdin = '') {
      if (args.length === 0) return { stdout: stdin, stderr: '', exitCode: 0 };
      let deleteMode = false;
      const nonFlags = [];
      for (const a of args) {
        if (a === '-d') deleteMode = true;
        else nonFlags.push(a.replace(/^["']|["']$/g, ''));
      }

      if (deleteMode && nonFlags.length > 0) {
        const delChars = nonFlags[0];
        const reg = new RegExp('[' + delChars.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&') + ']', 'g');
        return { stdout: stdin.replace(reg, ''), stderr: '', exitCode: 0 };
      }

      if (nonFlags.length >= 2) {
        const set1 = nonFlags[0];
        const set2 = nonFlags[1];
        if (set1 === 'a-z' && set2 === 'A-Z') {
          return { stdout: stdin.toUpperCase(), stderr: '', exitCode: 0 };
        }
        if (set1 === 'A-Z' && set2 === 'a-z') {
          return { stdout: stdin.toLowerCase(), stderr: '', exitCode: 0 };
        }
        let res = '';
        for (let ch of stdin) {
          const idx = set1.indexOf(ch);
          if (idx !== -1 && idx < set2.length) res += set2[idx];
          else res += ch;
        }
        return { stdout: res, stderr: '', exitCode: 0 };
      }

      return { stdout: stdin, stderr: '', exitCode: 0 };
    }

    cmdSed(args, stdin = '') {
      const files = [];
      let expression = '';

      for (const a of args) {
        if (!expression && (a.startsWith('s/') || a.startsWith("'s/") || a.startsWith('"s/'))) {
          expression = a.replace(/^["']|["']$/g, '');
        } else if (!a.startsWith('-')) {
          files.push(a);
        }
      }

      let content = stdin;
      if (files.length > 0) {
        const node = this.vfs.getNode(files[0], this.cwd);
        if (!node) return { stdout: '', stderr: `sed: cannot read ${files[0]}: No such file`, exitCode: 2 };
        content = node.content || '';
      }

      if (!expression) return { stdout: content, stderr: '', exitCode: 0 };

      // s/pattern/replacement/flags
      const match = expression.match(/^s\/(.*?)\/(.*?)\/(.*)$/);
      if (match) {
        const pat = match[1];
        const rep = match[2];
        const flags = match[3];
        try {
          const reg = new RegExp(pat, flags.includes('g') ? 'g' : '');
          return { stdout: content.replace(reg, rep), stderr: '', exitCode: 0 };
        } catch (e) {
          return { stdout: '', stderr: `sed: ${e.message}`, exitCode: 1 };
        }
      }

      return { stdout: content, stderr: '', exitCode: 0 };
    }

    cmdAwk(args, stdin = '') {
      let delim = /\s+/;
      let prog = '';
      const files = [];

      for (let i = 0; i < args.length; i++) {
        if (args[i] === '-F' && args[i + 1]) {
          delim = args[i + 1];
          i++;
        } else if (args[i].startsWith('-F')) {
          delim = args[i].slice(2);
        } else if (!prog) {
          prog = args[i].replace(/^["']|["']$/g, '');
        } else {
          files.push(args[i]);
        }
      }

      let content = stdin;
      if (files.length > 0) {
        const node = this.vfs.getNode(files[0], this.cwd);
        if (!node) return { stdout: '', stderr: `awk: cannot open file ${files[0]}`, exitCode: 2 };
        content = node.content || '';
      }

      const printMatch = prog.match(/\{\s*print\s+(.*?)\s*\}/);
      if (printMatch) {
        const fields = printMatch[1].split(/[\s,]+/).map(f => {
          if (f.startsWith('$')) return parseInt(f.slice(1), 10);
          return f.replace(/^["']|["']$/g, '');
        });

        const lines = content.split('\n').filter(Boolean).map(line => {
          const cols = line.split(delim);
          return fields.map(f => typeof f === 'number' ? (f === 0 ? line : cols[f - 1] || '') : f).join(' ');
        });

        return { stdout: lines.join('\n'), stderr: '', exitCode: 0 };
      }

      return { stdout: content, stderr: '', exitCode: 0 };
    }

    cmdBase64(args, stdin = '') {
      const decode = args.includes('-d') || args.includes('--decode');
      const files = args.filter(a => !a.startsWith('-'));

      let content = stdin;
      if (files.length > 0) {
        const node = this.vfs.getNode(files[0], this.cwd);
        if (!node) return { stdout: '', stderr: `base64: ${files[0]}: No such file or directory`, exitCode: 1 };
        content = node.content || '';
      }

      try {
        if (decode) {
          const res = typeof atob !== 'undefined' ? atob(content.trim()) : Buffer.from(content.trim(), 'base64').toString('utf8');
          return { stdout: res, stderr: '', exitCode: 0 };
        } else {
          const res = typeof btoa !== 'undefined' ? btoa(content) : Buffer.from(content).toString('base64');
          return { stdout: res, stderr: '', exitCode: 0 };
        }
      } catch (e) {
        return { stdout: '', stderr: `base64: invalid input: ${e.message}`, exitCode: 1 };
      }
    }

    cmdMd5sum(args, stdin = '') {
      const files = args.filter(a => !a.startsWith('-'));
      let content = stdin;
      let label = '-';
      if (files.length > 0) {
        const node = this.vfs.getNode(files[0], this.cwd);
        if (!node) return { stdout: '', stderr: `md5sum: ${files[0]}: No such file`, exitCode: 1 };
        content = node.content || '';
        label = files[0];
      }
      let hash = 0;
      for (let i = 0; i < content.length; i++) {
        hash = (hash * 31 + content.charCodeAt(i)) & 0xffffffff;
      }
      const hex = Math.abs(hash).toString(16).padStart(32, '0');
      return { stdout: `${hex}  ${label}`, stderr: '', exitCode: 0 };
    }

    cmdSha256sum(args, stdin = '') {
      const files = args.filter(a => !a.startsWith('-'));
      let content = stdin;
      let label = '-';
      if (files.length > 0) {
        const node = this.vfs.getNode(files[0], this.cwd);
        if (!node) return { stdout: '', stderr: `sha256sum: ${files[0]}: No such file`, exitCode: 1 };
        content = node.content || '';
        label = files[0];
      }
      let h1 = 0x6a09e667, h2 = 0xbb67ae85;
      for (let i = 0; i < content.length; i++) {
        const code = content.charCodeAt(i);
        h1 = (h1 ^ code) * 16777619;
        h2 = (h2 + code) * 31;
      }
      const hex1 = (h1 >>> 0).toString(16).padStart(8, '0');
      const hex2 = (h2 >>> 0).toString(16).padStart(8, '0');
      const full = (hex1 + hex2).repeat(4).slice(0, 64);
      return { stdout: `${full}  ${label}`, stderr: '', exitCode: 0 };
    }

    cmdChmod(args) {
      if (args.length < 2) return { stdout: '', stderr: 'chmod: missing operand', exitCode: 1 };
      const mode = args[0];
      const target = args[1];
      const node = this.vfs.getNode(target, this.cwd);
      if (!node) return { stdout: '', stderr: `chmod: cannot access '${target}': No such file or directory`, exitCode: 1 };

      if (mode.includes('+x')) {
        node.perms = 'rwxr-xr-x';
      } else if (mode.includes('-x')) {
        node.perms = 'rw-r--r--';
      } else if (mode === '755') {
        node.perms = 'rwxr-xr-x';
      } else if (mode === '644') {
        node.perms = 'rw-r--r--';
      }
      this.vfs.save();
      return { stdout: '', stderr: '', exitCode: 0 };
    }

    cmdChown(args) {
      if (args.length < 2) return { stdout: '', stderr: 'chown: missing operand', exitCode: 1 };
      const owner = args[0];
      const target = args[1];
      const node = this.vfs.getNode(target, this.cwd);
      if (!node) return { stdout: '', stderr: `chown: cannot access '${target}': No such file or directory`, exitCode: 1 };
      node.owner = owner;
      this.vfs.save();
      return { stdout: '', stderr: '', exitCode: 0 };
    }

    cmdDiff(args) {
      if (args.length < 2) return { stdout: '', stderr: 'diff: missing operand', exitCode: 2 };
      const n1 = this.vfs.getNode(args[0], this.cwd);
      const n2 = this.vfs.getNode(args[1], this.cwd);
      if (!n1) return { stdout: '', stderr: `diff: ${args[0]}: No such file`, exitCode: 2 };
      if (!n2) return { stdout: '', stderr: `diff: ${args[1]}: No such file`, exitCode: 2 };

      const l1 = (n1.content || '').split('\n');
      const l2 = (n2.content || '').split('\n');
      const diffs = [];
      const max = Math.max(l1.length, l2.length);

      for (let i = 0; i < max; i++) {
        if (l1[i] !== l2[i]) {
          if (l1[i] !== undefined) diffs.push(`< ${l1[i]}`);
          if (l2[i] !== undefined) diffs.push(`> ${l2[i]}`);
        }
      }

      return { stdout: diffs.join('\n'), stderr: '', exitCode: diffs.length > 0 ? 1 : 0 };
    }

    cmdFind(args) {
      let targetPath = this.cwd;
      let nameFilter = null;

      for (let i = 0; i < args.length; i++) {
        if (args[i] === '-name' && args[i + 1]) {
          nameFilter = args[i + 1].replace(/^["']|["']$/g, '');
          i++;
        } else if (!args[i].startsWith('-')) {
          targetPath = args[i];
        }
      }

      const results = [];
      const walk = (node, pathSoFar) => {
        if (!node) return;
        if (!nameFilter || (nameFilter.startsWith('*') ? node.name.endsWith(nameFilter.slice(1)) : node.name === nameFilter)) {
          results.push(pathSoFar);
        }
        if (node.type === 'dir' && node.children) {
          for (const [k, child] of Object.entries(node.children)) {
            walk(child, pathSoFar === '/' ? `/${k}` : `${pathSoFar}/${k}`);
          }
        }
      };

      const start = this.vfs.getNode(targetPath, this.cwd);
      if (!start) return { stdout: '', stderr: `find: '${targetPath}': No such file or directory`, exitCode: 1 };
      walk(start, targetPath);
      return { stdout: results.join('\n'), stderr: '', exitCode: 0 };
    }

    cmdTree(target = '.') {
      const root = this.vfs.getNode(target, this.cwd);
      if (!root) return { stdout: '', stderr: `tree: '${target}': No such file or directory`, exitCode: 1 };

      const lines = [target];
      let dirCount = 0;
      let fileCount = 0;

      const build = (node, prefix = '') => {
        if (!node || !node.children) return;
        const keys = Object.keys(node.children).sort();
        keys.forEach((key, index) => {
          const isLast = index === keys.length - 1;
          const child = node.children[key];
          const branch = isLast ? '└── ' : '├── ';
          const nextPrefix = prefix + (isLast ? '    ' : '│   ');
          const isDir = child.type === 'dir';

          if (isDir) {
            dirCount++;
            lines.push(`${prefix}${branch}\x1b[34m${key}/\x1b[0m`);
            build(child, nextPrefix);
          } else {
            fileCount++;
            const icon = child.perms?.includes('x') ? '\x1b[32m' : '';
            const end = child.perms?.includes('x') ? '*\x1b[0m' : '';
            lines.push(`${prefix}${branch}${icon}${key}${end}`);
          }
        });
      };

      build(root);
      lines.push(`\n${dirCount} directories, ${fileCount} files`);
      return { stdout: lines.join('\n'), stderr: '', exitCode: 0 };
    }

    cmdWhich(name) {
      if (!name) return { stdout: '', stderr: '', exitCode: 1 };
      const binNode = this.vfs.getNode('/bin');
      if (binNode && binNode.children && binNode.children[name]) {
        return { stdout: `/bin/${name}`, stderr: '', exitCode: 0 };
      }
      return { stdout: '', stderr: `which: no ${name} in (${this.env.PATH})`, exitCode: 1 };
    }

    cmdUname(args) {
      if (args.includes('-a')) {
        return { stdout: 'Linux linux-vm 6.12.4-generic #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux', stderr: '', exitCode: 0 };
      }
      if (args.includes('-r')) return { stdout: '6.12.4-generic', stderr: '', exitCode: 0 };
      if (args.includes('-m')) return { stdout: 'x86_64', stderr: '', exitCode: 0 };
      if (args.includes('-s')) return { stdout: 'Linux', stderr: '', exitCode: 0 };
      return { stdout: 'Linux', stderr: '', exitCode: 0 };
    }

    cmdUptime() {
      return { stdout: ' 21:42:00 up 18 days, 4:12,  1 user,  load average: 0.14, 0.08, 0.05', stderr: '', exitCode: 0 };
    }

    cmdCal() {
      const now = new Date();
      const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
      const header = `   ${monthNames[now.getMonth()]} ${now.getFullYear()}`;
      const days = 'Su Mo Tu We Th Fr Sa';
      return { stdout: `${header}\n${days}\n                1  2\n 3  4  5  6  7  8  9\n10 11 12 13 14 15 16\n17 18 19 20 21 22 23\n24 25 26 27 28 29 30`, stderr: '', exitCode: 0 };
    }

    cmdFree(args) {
      return {
        stdout: '               total        used        free      shared  buff/cache   available\nMem:           32070        8412       17366         412        6291       23246\nSwap:          16384           0       16384',
        stderr: '',
        exitCode: 0
      };
    }

    cmdPs(args) {
      return {
        stdout: '  PID TTY          TIME CMD\n    1 ?        00:00:02 systemd\n  120 ?        00:00:00 systemd-journal\n  410 ?        00:00:01 dbus-daemon\n 1420 pts/0    00:00:00 bash\n 1560 pts/0    00:00:00 ps',
        stderr: '',
        exitCode: 0
      };
    }

    cmdTop() {
      return {
        stdout: 'top - 21:42:15 up 18 days, 1 user, load average: 0.14, 0.08, 0.05\nTasks: 184 total, 1 running, 183 sleeping, 0 stopped, 0 zombie\n%Cpu(s):  1.2 us,  0.4 sy,  0.0 ni, 98.2 id,  0.2 wa,  0.0 hi,  0.0 si\nMiB Mem :  32070.8 total,  17366.4 free,   8412.2 used,   6291.2 buff/cache\nMiB Swap:  16384.0 total,  16384.0 free,      0.0 used.  23246.2 avail Mem\n\n  PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND\n 1420 user      20   0   14210   5820   3412 S   0.8   0.0   0:00.42 bash\n    1 root      20   0  168420  12840   8920 S   0.0   0.0   0:02.14 systemd\n  410 messageb  20   0    9420   3820   2910 S   0.0   0.0   0:01.08 dbus-daemon',
        stderr: '',
        exitCode: 0
      };
    }

    cmdExport(args) {
      if (args.length === 0) {
        return { stdout: Object.entries(this.env).map(([k, v]) => `declare -x ${k}="${v}"`).join('\n'), stderr: '', exitCode: 0 };
      }
      for (const a of args) {
        if (a.includes('=')) {
          const [k, ...vParts] = a.split('=');
          const val = vParts.join('=').replace(/^["']|["']$/g, '');
          this.env[k] = this.expandVariables(val);
        }
      }
      return { stdout: '', stderr: '', exitCode: 0 };
    }

    cmdAlias(args) {
      if (args.length === 0) {
        return { stdout: Object.entries(this.aliases).map(([k, v]) => `alias ${k}='${v}'`).join('\n'), stderr: '', exitCode: 0 };
      }
      const pair = args.join(' ');
      if (pair.includes('=')) {
        const [k, ...v] = pair.split('=');
        this.aliases[k.trim()] = v.join('=').replace(/^["']|["']$/g, '');
      }
      return { stdout: '', stderr: '', exitCode: 0 };
    }

    cmdHistory(args) {
      const lines = this.history.map((cmd, i) => `  ${String(i + 1).padStart(4)}  ${cmd}`);
      return { stdout: lines.join('\n'), stderr: '', exitCode: 0 };
    }

    cmdTest(args) {
      const tokens = args.filter(a => a !== ']');
      if (tokens.length === 0) return { stdout: '', stderr: '', exitCode: 1 };
      if (tokens.length === 3 && (tokens[1] === '=' || tokens[1] === '==')) {
        return { stdout: '', stderr: '', exitCode: tokens[0] === tokens[2] ? 0 : 1 };
      }
      if (tokens.length === 3 && tokens[1] === '!=') {
        return { stdout: '', stderr: '', exitCode: tokens[0] !== tokens[2] ? 0 : 1 };
      }
      if (tokens.length === 2 && tokens[0] === '-f') {
        const node = this.vfs.getNode(tokens[1], this.cwd);
        return { stdout: '', stderr: '', exitCode: (node && node.type === 'file') ? 0 : 1 };
      }
      if (tokens.length === 2 && tokens[0] === '-d') {
        const node = this.vfs.getNode(tokens[1], this.cwd);
        return { stdout: '', stderr: '', exitCode: (node && node.type === 'dir') ? 0 : 1 };
      }
      return { stdout: '', stderr: '', exitCode: tokens[0] ? 0 : 1 };
    }

    evalCondition(condStr) {
      const parts = this.tokenize(condStr).map(t => this.expandVariables(t));
      const res = this.cmdTest(parts);
      return res.exitCode === 0;
    }

    cmdNeofetch() {
      const art = `
\x1b[36m                   -\`                    \x1b[1;36m${this.user}@${this.hostname}\x1b[0m
\x1b[36m                  .o+\`                   ------------------------------\x1b[0m
\x1b[36m                 \`ooo/                   \x1b[36mOS:\x1b[0m Linux POSIX Workstation x86_64
\x1b[36m                \`+oooo:                  \x1b[36mHost:\x1b[0m Linux Virtual Machine v3.0
\x1b[36m               \`+oooooo:                 \x1b[36mKernel:\x1b[0m 6.12.4-generic
\x1b[36m               -+oooooo+:                \x1b[36mUptime:\x1b[0m 18 days, 4 hours
\x1b[36m             \`/:-:++oooo+:               \x1b[36mPackages:\x1b[0m 1420 (pacman/apt)
\x1b[36m            \`/++++/+++++++:              \x1b[36mShell:\x1b[0m bash 5.2.26
\x1b[36m           \`/++++++++++++++:             \x1b[36mTerminal:\x1b[0m VT-100 Linux Console
\x1b[36m          \`/+++ooooooooooooo/\`           \x1b[36mCPU:\x1b[0m Intel i9-14900K (24) @ 5.80GHz
\x1b[36m         ./ooosssso++osssssso+\`          \x1b[36mMemory:\x1b[0m 8412MiB / 32070MiB
\x1b[36m        .oossssso-\`\`\`\`/ossssss+\`         \x1b[36mFilesystem:\x1b[0m VFS Linux In-Memory / LocalStorage
\x1b[36m       -osssssso.      :ssssssso.        \x1b[36mRuntimes:\x1b[0m Bash, Python 3.12, Node.js v20
\x1b[36m      :osssssss/        osssso+++.       
\x1b[36m     /ossssssss/        +ssssooo/-       
\x1b[36m   \`/ossssso+/:-        -:/+osssso+-     
\x1b[36m  \`+sso+:-\`                 \`.-/+oso.    
\x1b[36m \`++:.                           \`-/+/   \x1b[40m   \x1b[41m   \x1b[42m   \x1b[43m   \x1b[44m   \x1b[45m   \x1b[46m   \x1b[47m   \x1b[0m
\x1b[36m .\`                                 \`/   \x1b[100m   \x1b[101m   \x1b[102m   \x1b[103m   \x1b[104m   \x1b[105m   \x1b[106m   \x1b[107m   \x1b[0m`;
      return { stdout: art.trim(), stderr: '', exitCode: 0 };
    }

    startCMatrix() {
      this.mode = 'cmatrix';
      this.clearScreen();
      this.appendLine('*** CMATRIX ACTIVATED — PRESS ANY KEY, "q", OR CTRL+C TO STOP STREAM ***', 'term-green');

      const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+-=~[]{}|;:,.<>?アイウエオカキクケコサシスセソタチツテト';
      const termWidth = 64;

      this.cmatrixInterval = setInterval(() => {
        let line = '';
        for (let i = 0; i < termWidth; i++) {
          const r = Math.random();
          if (r < 0.25) {
            line += chars[Math.floor(Math.random() * chars.length)];
          } else {
            line += ' ';
          }
        }
        this.appendLine(line, 'term-matrix');
        if (this.screenEl) this.screenEl.scrollTop = this.screenEl.scrollHeight;
      }, 70);

      const stopHandler = () => {
        window.removeEventListener('keydown', stopHandler);
        this.stopCMatrix();
      };
      window.addEventListener('keydown', stopHandler);
    }

    stopCMatrix() {
      if (this.cmatrixInterval) {
        clearInterval(this.cmatrixInterval);
        this.cmatrixInterval = null;
      }
      this.mode = 'shell';
      this.appendLine('*** STREAM TERMINATED ***', 'term-cyan');
      this.updatePrompt();
    }

    cmdCowsay(msg) {
      const len = msg.length;
      const border = '-'.repeat(len + 2);
      const bubble = ` ${border}\n< ${msg} >\n ${border}\n`;
      const cow = `        \\   ^__^\n         \\  (oo)\\_______\n            (__)\\       )\\/\\\n                ||----w |\n                ||     ||\n`;
      return { stdout: bubble + cow, stderr: '', exitCode: 0 };
    }

    cmdFortune() {
      const fortunes = [
        '"There are 10 types of people in the world: those who understand binary, and those who do not."',
        '"Premature optimization is the root of all evil." — Donald Knuth',
        '"Simplicity is prerequisite for reliability." — Edsger W. Dijkstra',
        '"Unix is simple. It just takes a genius to understand its simplicity." — Dennis Ritchie',
        '"Any fool can write code that a computer can understand. Good programmers write code that humans can understand." — Martin Fowler',
        '"Talk is cheap. Show me the code." — Linus Torvalds'
      ];
      return { stdout: fortunes[Math.floor(Math.random() * fortunes.length)], stderr: '', exitCode: 0 };
    }

    cmdSl() {
      const train = `
      ====        ________                ___________
  _D _|  |_______/        \\__I_I_____===__|_________|
   |(_)---  |   H\\________/ _____ |   (|) |      |
   /     |  |   H  |  |     |   | |       |      |
  |      |  |   H  |__--------------------|______|
  | ________|___H__/__|_____/[][]~\\_______|_____|
  |/ |   |_____I_____I_____I_____I_____I_____|
__/__/__/__/__/__/__/__/__/__/__/__/__/__/__/____
      (O)  (O)        (O)(O)           (O)(O)   (O)(O)
`;
      return { stdout: train, stderr: '', exitCode: 0 };
    }

    cmdCurl(args) {
      const url = args.find(a => !a.startsWith('-'));
      if (!url) return { stdout: '', stderr: 'curl: try \'curl --help\' for more information', exitCode: 2 };
      return {
        stdout: `HTTP/2 200 OK\nserver: nginx/1.24.0 (Ubuntu)\ndate: ${new Date().toUTCString()}\ncontent-type: application/json; charset=utf-8\ncache-control: public, max-age=3600\n\n{\n  "status": "success",\n  "endpoint": "${url}",\n  "timestamp": ${Date.now()},\n  "network": "POSIX VM Loopback Socket"\n}`,
        stderr: '',
        exitCode: 0
      };
    }

    cmdPing(args) {
      const host = args.find(a => !a.startsWith('-')) || 'localhost';
      const lines = [
        `PING ${host} (127.0.0.1) 56(84) bytes of data.`,
        `64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=0.038 ms`,
        `64 bytes from 127.0.0.1: icmp_seq=2 ttl=64 time=0.041 ms`,
        `64 bytes from 127.0.0.1: icmp_seq=3 ttl=64 time=0.039 ms`,
        `--- ${host} ping statistics ---`,
        `3 packets transmitted, 3 received, 0% packet loss, time 2004ms`,
        `rtt min/avg/max/mdev = 0.038/0.039/0.041/0.001 ms`
      ];
      return { stdout: lines.join('\n'), stderr: '', exitCode: 0 };
    }

    cmdIfconfig() {
      return {
        stdout: `eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500\n        inet 192.168.1.150  netmask 255.255.255.0  broadcast 192.168.1.255\n        ether 52:54:00:12:34:56  txqueuelen 1000  (Ethernet)\n        RX packets 94210  bytes 84210048 (80.3 MiB)\n        TX packets 58210  bytes 34210984 (32.6 MiB)\n\nlo: flags=73<UP,LOOPBACK,RUNNING>  mtu 65536\n        inet 127.0.0.1  netmask 255.0.0.0\n        loop  txqueuelen 1000  (Local Loopback)`,
        stderr: '',
        exitCode: 0
      };
    }

    // ========================================================================
    // Python & Node Interpreters & Script Runners
    // ========================================================================
    cmdPython(args) {
      const cIdx = args.indexOf('-c');
      if (cIdx !== -1 && args[cIdx + 1]) {
        const code = args.slice(cIdx + 1).join(' ').replace(/^["']|["']$/g, '');
        return this.runPythonCode(code);
      }

      const scriptFile = args.find(a => !a.startsWith('-'));
      if (scriptFile) {
        const node = this.vfs.getNode(scriptFile, this.cwd);
        if (!node) return { stdout: '', stderr: `python3: can't open file '${scriptFile}': No such file or directory`, exitCode: 2 };
        return this.runPythonCode(node.content || '');
      }

      this.mode = 'python_repl';
      this.updatePrompt();
      return {
        stdout: 'Python 3.12.4 (main, Jun  7 2024, 06:33:07) [GCC 14.1.1] on linux\nType "help", "copyright", "credits" or "license" for more information.\nType "exit()" or press Ctrl+C to return to bash shell.',
        stderr: '',
        exitCode: 0
      };
    }

    executePythonRepl(input) {
      if (input === 'exit()' || input === 'quit()' || input === 'exit' || input === 'quit') {
        this.exitRepl();
        return;
      }
      const res = this.runPythonCode(input);
      if (res.stdout) this.appendLine(res.stdout);
      if (res.stderr) this.appendLine(res.stderr, 'term-error');
    }

    runPythonCode(code) {
      const logs = [];
      try {
        const pyPrint = (...args) => logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' '));
        const pyLen = (obj) => obj?.length ?? Object.keys(obj || {}).length;
        const pyRange = (start, stop, step = 1) => {
          if (stop === undefined) { stop = start; start = 0; }
          const res = [];
          for (let i = start; step > 0 ? i < stop : i > stop; i += step) res.push(i);
          return res;
        };
        const pySum = (arr) => arr.reduce((a, b) => a + b, 0);

        let jsCode = code
          .replace(/print\((.*?)\)/g, 'print($1)')
          .replace(/True/g, 'true')
          .replace(/False/g, 'false')
          .replace(/None/g, 'null')
          .replace(/\bdef\s+([a-zA-Z0-9_]+)\s*\((.*?)\):/g, 'function $1($2) {')
          .replace(/\belif\b/g, 'else if');

        const sandbox = {
          print: pyPrint,
          len: pyLen,
          range: pyRange,
          sum: pySum,
          math: Math,
          time: { time: () => Date.now() / 1000 },
          ...this.pythonScope
        };

        const fn = new Function(...Object.keys(sandbox), `
          try {
            ${jsCode.includes('return') || jsCode.includes(';') || jsCode.includes('\n') || jsCode.includes('=') ? jsCode : 'return (' + jsCode + ');'}
          } catch(e) {
            throw e;
          }
        `);

        const result = fn(...Object.values(sandbox));
        if (result !== undefined && logs.length === 0) {
          logs.push(typeof result === 'object' ? JSON.stringify(result) : String(result));
        }
        return { stdout: logs.join('\n'), stderr: '', exitCode: 0 };
      } catch (err) {
        return { stdout: logs.join('\n'), stderr: `Traceback (most recent call last):\n  File "<stdin>", line 1\nSyntaxError: ${err.message}`, exitCode: 1 };
      }
    }

    cmdNode(args) {
      const eIdx = args.indexOf('-e');
      if (eIdx !== -1 && args[eIdx + 1]) {
        const code = args.slice(eIdx + 1).join(' ').replace(/^["']|["']$/g, '');
        return this.runNodeCode(code);
      }

      const scriptFile = args.find(a => !a.startsWith('-'));
      if (scriptFile) {
        const node = this.vfs.getNode(scriptFile, this.cwd);
        if (!node) return { stdout: '', stderr: `node: cannot find module '${scriptFile}'`, exitCode: 1 };
        return this.runNodeCode(node.content || '');
      }

      this.mode = 'node_repl';
      this.updatePrompt();
      return {
        stdout: 'Welcome to Node.js v20.15.0.\nType ".help" for more information.\nType ".exit" or press Ctrl+C to return to bash shell.',
        stderr: '',
        exitCode: 0
      };
    }

    executeNodeRepl(input) {
      if (input === '.exit' || input === 'exit' || input === 'quit') {
        this.exitRepl();
        return;
      }
      const res = this.runNodeCode(input);
      if (res.stdout) this.appendLine(res.stdout);
      if (res.stderr) this.appendLine(res.stderr, 'term-error');
    }

    runNodeCode(code) {
      const logs = [];
      const customConsole = {
        log: (...a) => logs.push(a.map(x => typeof x === 'object' ? JSON.stringify(x, null, 2) : String(x)).join(' ')),
        error: (...a) => logs.push('[ERROR] ' + a.join(' ')),
        warn: (...a) => logs.push('[WARN] ' + a.join(' '))
      };

      try {
        const fn = new Function('console', `
          try {
            ${code.includes('return') || code.includes(';') || code.includes('\n') || code.includes('let ') || code.includes('const ') || code.includes('var ') ? code : 'return (' + code + ');'}
          } catch(e) { throw e; }
        `);
        const res = fn(customConsole);
        if (res !== undefined && logs.length === 0) {
          logs.push(typeof res === 'object' ? JSON.stringify(res, null, 2) : String(res));
        }
        return { stdout: logs.join('\n'), stderr: '', exitCode: 0 };
      } catch (err) {
        return { stdout: logs.join('\n'), stderr: `Uncaught Exception: ${err.message}`, exitCode: 1 };
      }
    }

    cmdBash(args) {
      const scriptFile = args.find(a => !a.startsWith('-'));
      const scriptArgs = args.filter(a => a !== scriptFile && !a.startsWith('-'));
      if (!scriptFile) return { stdout: 'GNU bash, version 5.2.26(1)-release (x86_64-pc-linux-gnu)', stderr: '', exitCode: 0 };
      return this.cmdExecuteScriptFile(scriptFile, scriptArgs);
    }

    cmdSource(args) {
      if (!args[0]) return { stdout: '', stderr: 'source: filename argument required', exitCode: 2 };
      return this.cmdExecuteScriptFile(args[0], args.slice(1));
    }

    cmdExecuteScriptFile(pathStr, scriptArgs = []) {
      const node = this.vfs.getNode(pathStr, this.cwd);
      if (!node) return { stdout: '', stderr: `bash: ${pathStr}: No such file or directory`, exitCode: 127 };
      if (node.type === 'dir') return { stdout: '', stderr: `bash: ${pathStr}: Is a directory`, exitCode: 126 };

      if (pathStr.endsWith('.py')) {
        return this.runPythonCode(node.content || '');
      }

      if (pathStr.endsWith('.js')) {
        return this.runNodeCode(node.content || '');
      }

      return this.executeScriptContent(node.content || '', scriptArgs);
    }

    runCommandCapture(cmdLine) {
      const assignMatch = cmdLine.match(/^([a-zA-Z_][a-zA-Z0-9_]*)=(.*)$/);
      if (assignMatch && !cmdLine.startsWith('./') && !cmdLine.startsWith('/')) {
        const varName = assignMatch[1];
        let rawVal = assignMatch[2].trim().replace(/^["']|["']$/g, '');
        rawVal = this.expandVariables(rawVal);
        this.env[varName] = rawVal;
        return { stdout: '', stderr: '', exitCode: 0 };
      }

      let append = false;
      let redirFile = null;
      let cleanCmd = cmdLine;

      if (cmdLine.includes('>>')) {
        const parts = cmdLine.split('>>');
        cleanCmd = parts[0].trim();
        redirFile = parts[1].trim();
        append = true;
      } else if (cmdLine.includes('>')) {
        const parts = cmdLine.split('>');
        cleanCmd = parts[0].trim();
        redirFile = parts[1].trim();
        append = false;
      }

      if (cleanCmd.includes('|')) {
        const pipeSegments = cleanCmd.split('|').map(s => s.trim()).filter(Boolean);
        let pipeInput = '';
        let lastExit = 0;

        for (let i = 0; i < pipeSegments.length; i++) {
          const segResult = this.runSingleCommand(pipeSegments[i], pipeInput);
          pipeInput = segResult.stdout || '';
          lastExit = segResult.exitCode || 0;
          if (segResult.stderr) {
            return { stdout: '', stderr: segResult.stderr, exitCode: lastExit };
          }
        }

        if (redirFile) {
          this.writeRedirection(redirFile, pipeInput, append);
          return { stdout: '', stderr: '', exitCode: lastExit };
        }
        return { stdout: pipeInput, stderr: '', exitCode: lastExit };
      }

      const res = this.runSingleCommand(cleanCmd, '');
      if (redirFile) {
        const output = res.stdout + (res.stderr ? '\n' + res.stderr : '');
        this.writeRedirection(redirFile, output, append);
        return { stdout: '', stderr: '', exitCode: res.exitCode || 0 };
      }
      return res;
    }

    executeScriptContent(content, scriptArgs = []) {
      const lines = content.split('\n');
      const outputs = [];
      const errors = [];
      let exitCode = 0;

      // Set positional parameters
      const savedArgs = {};
      for (let idx = 0; idx <= 9; idx++) {
        savedArgs[idx] = this.env[idx];
        this.env[idx] = scriptArgs[idx - 1] || '';
      }
      this.env['#'] = String(scriptArgs.length);
      this.env['@'] = scriptArgs.join(' ');

      let i = 0;
      while (i < lines.length) {
        let line = lines[i].trim();
        i++;
        if (!line || line.startsWith('#')) continue;

        // For loop block: for <var> in <items>; do ... done
        const forMatch = line.match(/^for\s+([a-zA-Z_][a-zA-Z0-9_]*)\s+in\s+(.*?)(?:;\s*do)?$/);
        if (forMatch) {
          const varName = forMatch[1];
          const itemsRaw = this.expandVariables(forMatch[2]);
          const items = itemsRaw.split(/\s+/).filter(Boolean);

          const bodyLines = [];
          let depth = 1;
          while (i < lines.length && depth > 0) {
            const bl = lines[i].trim();
            i++;
            if (bl === 'done' || bl.startsWith('done;') || bl.endsWith(';done')) {
              depth--;
              if (depth === 0) break;
            }
            if (bl.startsWith('for ')) depth++;
            if (bl !== 'do') bodyLines.push(bl);
          }

          for (const item of items) {
            this.env[varName] = item;
            for (const bl of bodyLines) {
              if (!bl || bl.startsWith('#')) continue;
              const res = this.runCommandCapture(bl);
              if (res.stdout) outputs.push(res.stdout);
              if (res.stderr) errors.push(res.stderr);
              exitCode = res.exitCode || 0;
            }
          }
          continue;
        }

        // If block: if [ ... ]; then ... else ... fi
        const ifMatch = line.match(/^if\s+\[\s*(.*?)\s*\](?:;\s*then)?$/);
        if (ifMatch) {
          const cond = ifMatch[1];
          const condResult = this.evalCondition(cond);

          const thenLines = [];
          const elseLines = [];
          let inElse = false;
          let depth = 1;

          while (i < lines.length && depth > 0) {
            const il = lines[i].trim();
            i++;
            if (il === 'fi' || il.startsWith('fi;') || il.endsWith(';fi')) {
              depth--;
              if (depth === 0) break;
            }
            if (il.startsWith('if ')) depth++;
            if (depth === 1 && il === 'else') {
              inElse = true;
              continue;
            }
            if (il !== 'then') {
              if (inElse) elseLines.push(il);
              else thenLines.push(il);
            }
          }

          const activeBranch = condResult ? thenLines : elseLines;
          for (const al of activeBranch) {
            if (!al || al.startsWith('#')) continue;
            const res = this.runCommandCapture(al);
            if (res.stdout) outputs.push(res.stdout);
            if (res.stderr) errors.push(res.stderr);
            exitCode = res.exitCode || 0;
          }
          continue;
        }

        const res = this.runCommandCapture(line);
        if (res.stdout) outputs.push(res.stdout);
        if (res.stderr) errors.push(res.stderr);
        exitCode = res.exitCode || 0;
      }

      // Restore parameters
      for (let k in savedArgs) {
        if (savedArgs[k] !== undefined) this.env[k] = savedArgs[k];
        else delete this.env[k];
      }
      delete this.env['#'];
      delete this.env['@'];

      return { stdout: outputs.join('\n'), stderr: errors.join('\n'), exitCode };
    }

    exitRepl() {
      this.mode = 'shell';
      this.updatePrompt();
    }

    // ========================================================================
    // In-Terminal Text Editor (Nano / Vim)
    // ========================================================================
    openNanoEditor(filename) {
      if (!filename) {
        this.appendLine('nano: missing filename operand', 'term-error');
        return;
      }

      this.mode = 'nano';
      this.nanoFile = filename;

      const node = this.vfs.getNode(filename, this.cwd);
      const initialContent = node ? (node.content || '') : '';

      let editorContainer = document.getElementById('termNanoEditorContainer');
      if (!editorContainer) {
        editorContainer = document.createElement('div');
        editorContainer.id = 'termNanoEditorContainer';
        editorContainer.className = 'terminal-nano-editor';
        if (this.screenEl) this.screenEl.appendChild(editorContainer);
      }

      editorContainer.style.display = 'flex';
      editorContainer.innerHTML = `
        <div class="nano-top-bar">
          <span class="nano-badge">GNU nano 7.2</span>
          <span class="nano-file-title">File: ${filename} ${node ? '' : '[New File]'}</span>
          <span class="nano-status" id="nanoStatusIndicator">Modified: False</span>
        </div>
        <textarea class="nano-textarea" id="nanoTextarea" spellcheck="false" placeholder="Type shell script or code here...">${this.escape(initialContent)}</textarea>
        <div class="nano-bottom-bar">
          <div class="nano-keys">
            <span class="nano-key"><b>^O</b> WriteOut</span>
            <span class="nano-key"><b>^X</b> Exit</span>
            <span class="nano-key"><b>^K</b> Cut</span>
            <span class="nano-key"><b>^U</b> Paste</span>
          </div>
          <div class="nano-actions">
            <button type="button" class="vintage-btn btn-sm" id="nanoSaveBtn" style="padding: 0.2rem 0.6rem; font-size: 0.75rem; background: rgba(16,185,129,0.2); border-color: #10b981; color: #10b981; cursor: pointer;">💾 Save File (^O)</button>
            <button type="button" class="vintage-btn btn-sm" id="nanoCloseBtn" style="padding: 0.2rem 0.6rem; font-size: 0.75rem; background: rgba(239,68,68,0.2); border-color: #ef4444; color: #ef4444; cursor: pointer;">✕ Exit (^X)</button>
          </div>
        </div>
      `;

      const textarea = editorContainer.querySelector('#nanoTextarea');
      const statusEl = editorContainer.querySelector('#nanoStatusIndicator');
      const saveBtn = editorContainer.querySelector('#nanoSaveBtn');
      const closeBtn = editorContainer.querySelector('#nanoCloseBtn');

      textarea.focus();

      textarea.addEventListener('input', () => {
        if (statusEl) statusEl.textContent = 'Modified: True';
      });

      const doSave = () => {
        const content = textarea.value;
        const existing = this.vfs.getNode(filename, this.cwd);
        if (existing) {
          existing.content = content;
          existing.size = content.length;
          existing.created = new Date().toISOString();
          this.vfs.save();
        } else {
          this.vfs.createFile(filename, content, this.cwd, this.user);
        }
        if (statusEl) statusEl.textContent = `[ Wrote ${content.split('\n').length} lines ]`;
      };

      const doClose = () => {
        editorContainer.style.display = 'none';
        this.mode = 'shell';
        this.appendLine(`[ nano: closed file ${filename} ]`, 'term-cyan');
        this.updatePrompt();
        if (this.inputEl) this.inputEl.focus();
      };

      saveBtn.addEventListener('click', doSave);
      closeBtn.addEventListener('click', doClose);

      textarea.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key.toLowerCase() === 'o') {
          e.preventDefault();
          doSave();
        } else if (e.ctrlKey && e.key.toLowerCase() === 'x') {
          e.preventDefault();
          doClose();
        }
      });
    }

    cmdSudo(args) {
      if (args.length === 0) return { stdout: 'usage: sudo [-u user] command', stderr: '', exitCode: 1 };
      if (args[0] === 'su' || args[0] === '-i') {
        this.user = 'root';
        this.env.USER = 'root';
        this.updatePrompt();
        return { stdout: 'Session upgraded to root privileges (UID 0). Type "exit" to drop privileges.', stderr: '', exitCode: 0 };
      }
      return this.runSingleCommand(args.join(' '), '');
    }

    cmdHelp() {
      const text = `
====================== POSIX LINUX SHELL & SCRIPTING MANUAL ======================
COMMAND               DESCRIPTION
---------------------------------------------------------------------------------
ls [-la] [path]       List directory contents with file attributes & colors
cd [dir]              Change working directory (supports ~, .., -)
pwd                   Print absolute working directory path
cat <file>            Concatenate and display file content
touch <file>          Create empty file or update timestamp
mkdir [-p] <dir>      Create one or more directories
rm [-rf] <path>       Remove file or directory hierarchy
cp [-r] <src> <dst>   Copy files or directories
mv <src> <dst>        Move or rename file or directory
echo [text]           Print text with variable & escape substitution

STREAM & TEXT PROCESSING
---------------------------------------------------------------------------------
grep [-ivnc] <pat>    Search file or stdin for matching lines (regex support)
sed 's/find/rep/g'    Stream editor substitution on file or stdin
awk '{print $1,$2}'   Pattern scanning and column/field extraction
cut [-d <del>] -f <n> Cut columns or fields by delimiter
sort [-rnu] [file]    Sort lines alphabetically, numerically (-n), or unique (-u)
uniq [-cd] [file]     Report or omit repeated lines
tr <set1> <set2>      Translate or delete characters (e.g. tr a-z A-Z)
head / tail [-n N]    Print first or last N lines of file or stdin
wc [-lwc] [file]      Count lines (-l), words (-w), and byte size (-c)
diff <file1> <file2>  Compare two text files line by line
base64 [-d] [file]    Encode or decode Base64 data streams
md5sum / sha256sum    Compute cryptographic checksum of file or stdin

SHELL PROGRAMMING & SCRIPTING
---------------------------------------------------------------------------------
bash / sh <file.sh>   Execute shell script with variables, loops, and commands
./<file.sh>           Execute script directly if executable permission set
VAR=value             Assign shell environment variable
$VAR or \${VAR}        Expand shell variable in commands and scripts
$((expression))       Evaluate arithmetic expressions (e.g. $((10 + 5)))
Pipes (|)             Pipe output of one command to input of next
Redirection (> / >>)  Redirect output to file (overwrite > or append >>)
Chaining (; && ||)    Execute sequentially (;), on success (&&), on failure (||)
for ... in ...; do    Shell for-loop construct
if [ ... ]; then      Shell conditional construct
nano / vim <file>     In-terminal full-screen editor with live save (^O) and exit (^X)

INTERPRETERS & LIVE RUNTIMES
---------------------------------------------------------------------------------
python3 / python      Interactive Python 3 REPL or run with -c / python3 file.py
node / js             Interactive Node.js REPL or run with -e / node file.js

SYSTEM TELEMETRY & HARDWARE
---------------------------------------------------------------------------------
whoami / id           Display active user identity and security groups
hostname              Display machine network hostname
uname [-a]            Print operating system kernel release & architecture
uptime                Report system uptime and rolling load averages
date / cal            Display system timestamp or calendar grid
free [-m]             Display memory and swap telemetry
df [-h]               Report filesystem disk usage
ps [aux]              Display active process status table
top / htop            Display dynamic real-time process list
chmod / chown         Change file mode permissions or owner
env / export / unset  View or configure environment variables
alias / unalias       Create or remove command shortcuts
history               Display numbered command history buffer
clear / Ctrl+L        Flush teletype terminal output buffer
sudo su               Elevate session to root (UID 0) privileges

DIAGNOSTIC & CYBER UTILITIES
---------------------------------------------------------------------------------
neofetch              Full-color ASCII Linux hardware and telemetry badge
cmatrix               Live Matrix green digital glyph rain (Ctrl+C to quit)
cowsay <text>         ASCII cow dialogue box
fortune               Random Unix hacker wisdom & aphorisms
sl                    Steam locomotive ASCII animation
curl / ping <target>  Network diagnostic utilities & probes
man <command>         View detailed manual entry for specific command
=================================================================================
`;
      return { stdout: text.trim(), stderr: '', exitCode: 0 };
    }

    cmdMan(command) {
      if (!command) return { stdout: 'What manual page do you want? (e.g. man bash, man grep, man sed)', stderr: '', exitCode: 1 };
      const manuals = {
        bash: 'NAME\n    bash - GNU Bourne-Again SHell\n\nSYNOPSIS\n    bash [options] [file [arguments]]\n\nDESCRIPTION\n    Bash is an sh-compatible command language interpreter that executes\n    commands read from the standard input or from a file. Bash incorporates\n    useful features from the Korn and C shells (ksh and csh).\n\nSHELL SCRIPTING\n    Variables: Assign with NAME=value, expand with $NAME.\n    Loops: for item in a b c; do echo $item; done\n    Conditions: if [ "$a" = "$b" ]; then echo match; fi\n    Pipes: command1 | command2 passes stdout of 1 as stdin to 2.',
        grep: 'NAME\n    grep - print lines that match patterns\n\nSYNOPSIS\n    grep [OPTION...] PATTERNS [FILE...]\n\nDESCRIPTION\n    grep searches for PATTERNS in each FILE or standard input.\n\nOPTIONS\n    -i  Ignore case distinctions\n    -v  Invert match: select non-matching lines\n    -n  Prefix each line of output with the 1-based line number\n    -c  Suppress normal output; print count of matching lines',
        sed: 'NAME\n    sed - stream editor for filtering and transforming text\n\nSYNOPSIS\n    sed [OPTION...] {script-only-if-no-other-script} [input-file...]\n\nDESCRIPTION\n    sed is a stream editor used to perform basic text transformations.\n    Common format: sed "s/search_pattern/replacement_text/g" input.txt',
        awk: 'NAME\n    awk - pattern scanning and text processing language\n\nSYNOPSIS\n    awk [-F fs] program-text [file ...]\n\nDESCRIPTION\n    awk scans each input file for lines that match any of a set of patterns.\n    Example: awk -F\',\' \'{print $1, $3}\' data.csv',
        nano: 'NAME\n    nano - Nano\'s ANOther editor, an enhanced free Pico clone\n\nSYNOPSIS\n    nano [filename]\n\nKEYBINDINGS\n    Ctrl+O  Write current buffer to file\n    Ctrl+X  Exit editor buffer and return to shell',
        cut: 'NAME\n    cut - remove sections from each line of files\n\nSYNOPSIS\n    cut -d DELIMITER -f FIELDS [FILE...]\n\nEXAMPLE\n    cut -d\',\' -f1,2 users.csv'
      };

      if (manuals[command]) {
        return { stdout: manuals[command], stderr: '', exitCode: 0 };
      }
      return { stdout: `MANUAL PAGE FOR '${command}':\nStandard POSIX utility. Type "help" to review syntax or "${command} --help" if supported.`, stderr: '', exitCode: 0 };
    }

    appendLine(text, className = '') {
      if (!this.outputEl) return;
      const line = document.createElement('div');
      line.className = `term-line ${className}`.trim();
      line.innerHTML = this.formatAnsi(text);
      this.outputEl.appendChild(line);

      if (this.screenEl) {
        this.screenEl.scrollTop = this.screenEl.scrollHeight;
      }
    }

    clearScreen() {
      if (!this.outputEl) return;
      this.outputEl.innerHTML = '';
      this.appendLine(`=== LINUX POSIX TERMINAL WORKSTATION (VT-100 / x86_64) ===`, 'term-dim');
      this.appendLine(`Type "help" to review POSIX utilities or click quick routines above.`, 'term-dim');
    }

    resetFS() {
      this.fs.reset();
      this.cwd = '/home/user';
      this.updatePrompt();
    }

    tokenize(str) {
      const tokens = [];
      let curr = '';
      let inQuote = null;

      for (let i = 0; i < str.length; i++) {
        const c = str[i];
        if (inQuote) {
          if (c === inQuote) {
            inQuote = null;
          } else {
            curr += c;
          }
        } else if (c === '"' || c === "'") {
          inQuote = c;
        } else if (/\s/.test(c)) {
          if (curr.length > 0) {
            tokens.push(curr);
            curr = '';
          }
        } else {
          curr += c;
        }
      }
      if (curr.length > 0) tokens.push(curr);
      return tokens;
    }

    expandVariables(str) {
      // Arithmetic expansion: $((a + b))
      str = str.replace(/\$\(\((.*?)\)\)/g, (match, expr) => {
        try {
          const sanitized = expr.replace(/\$([a-zA-Z_][a-zA-Z0-9_]*)/g, (_, name) => this.env[name] || '0')
                                .replace(/\b([a-zA-Z_][a-zA-Z0-9_]*)\b/g, (_, name) => this.env[name] !== undefined ? this.env[name] : name);
          if (/^[0-9+\-*/\s()]+$/.test(sanitized)) {
            return String(Function('"use strict"; return (' + sanitized + ')')());
          }
          return match;
        } catch (e) {
          return '0';
        }
      });

      // Special variables: $?
      str = str.replace(/\$\?/g, String(this.lastExitCode));

      // ${VAR} and $VAR (named variables or $0..$9)
      str = str.replace(/\$\{([a-zA-Z_][a-zA-Z0-9_]*|[0-9#@])\}/g, (match, varName) => {
        return this.env[varName] !== undefined ? this.env[varName] : '';
      });
      str = str.replace(/\$([a-zA-Z_][a-zA-Z0-9_]*)/g, (match, varName) => {
        return this.env[varName] !== undefined ? this.env[varName] : '';
      });

      return str;
    }

    formatDate(isoStr) {
      const d = isoStr ? new Date(isoStr) : new Date();
      const m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()];
      const day = String(d.getDate()).padStart(2, ' ');
      const hour = String(d.getHours()).padStart(2, '0');
      const min = String(d.getMinutes()).padStart(2, '0');
      return `${m} ${day} ${hour}:${min}`;
    }

    escape(str) {
      if (typeof str !== 'string') return str;
      return str.replace(/[&<>'"]/g, tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag));
    }

    formatAnsi(text) {
      if (!text) return '';
      let escaped = this.escape(text);

      escaped = escaped
        .replace(/\x1b\[36m/g, '<span style="color:#00f0ff;">')
        .replace(/\x1b\[1;36m/g, '<span style="color:#00f0ff;font-weight:700;">')
        .replace(/\x1b\[32m/g, '<span style="color:#10b981;">')
        .replace(/\x1b\[34m/g, '<span style="color:#60a5fa;">')
        .replace(/\x1b\[31m/g, '<span style="color:#ef4444;">')
        .replace(/\x1b\[33m/g, '<span style="color:#f59e0b;">')
        .replace(/\x1b\[7m/g, '<span style="background:#00f0ff;color:#050711;padding:0 2px;">')
        .replace(/\x1b\[40m/g, '<span style="background:#000000;padding:0 3px;">')
        .replace(/\x1b\[41m/g, '<span style="background:#ef4444;padding:0 3px;">')
        .replace(/\x1b\[42m/g, '<span style="background:#10b981;padding:0 3px;">')
        .replace(/\x1b\[43m/g, '<span style="background:#f59e0b;padding:0 3px;">')
        .replace(/\x1b\[44m/g, '<span style="background:#3b82f6;padding:0 3px;">')
        .replace(/\x1b\[45m/g, '<span style="background:#a855f7;padding:0 3px;">')
        .replace(/\x1b\[46m/g, '<span style="background:#06b6d4;padding:0 3px;">')
        .replace(/\x1b\[47m/g, '<span style="background:#f8fafc;padding:0 3px;">')
        .replace(/\x1b\[100m/g, '<span style="background:#475569;padding:0 3px;">')
        .replace(/\x1b\[101m/g, '<span style="background:#f87171;padding:0 3px;">')
        .replace(/\x1b\[102m/g, '<span style="background:#34d399;padding:0 3px;">')
        .replace(/\x1b\[103m/g, '<span style="background:#fbbf24;padding:0 3px;">')
        .replace(/\x1b\[104m/g, '<span style="background:#60a5fa;padding:0 3px;">')
        .replace(/\x1b\[105m/g, '<span style="background:#c084fc;padding:0 3px;">')
        .replace(/\x1b\[106m/g, '<span style="background:#22d3ee;padding:0 3px;">')
        .replace(/\x1b\[107m/g, '<span style="background:#ffffff;padding:0 3px;">')
        .replace(/\x1b\[0m/g, '</span>');

      return escaped;
    }
  }

  return {
    VirtualFS,
    LinuxTerminalVM
  };
});
