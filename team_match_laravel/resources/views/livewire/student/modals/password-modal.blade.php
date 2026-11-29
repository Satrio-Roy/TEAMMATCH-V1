
<!-- ================= MODAL: KEAMANAN AKUN & GANTI KATA SANDI ================= -->
<div
    id="passwordChangeModalOverlay"
    role="dialog"
    aria-modal="true"
    aria-labelledby="passwordModalTitle"
    style="display: none; position: fixed; inset: 0; z-index: 9999; background: rgba(15, 23, 42, 0.65); backdrop-filter: blur(6px); align-items: center; justify-content: center; padding: 16px; opacity: 0; transition: opacity 0.2s ease;"
    onclick="handleModalBackdropClick(event)"
>
    <div
        id="passwordChangeModalCard"
        style="width: 100%; max-width: 380px; background: #FFFFFF; border-radius: 14px; box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.28), 0 0 0 1px rgba(15, 23, 42, 0.08); overflow: hidden; transform: scale(0.95); transition: transform 0.2s ease; display: flex; flex-direction: column;"
        onclick="event.stopPropagation()"
    >
        <!-- Modal Header -->
        <div style="padding: 18px 20px 14px; border-bottom: 1px solid #F1F5F9; display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;">
            <div style="display: flex; align-items: center; gap: 12px;">
                <div style="width: 38px; height: 38px; border-radius: 10px; background-color: #E3EEFF; display: flex; align-items: center; justify-content: center; color: #2563EB; flex-shrink: 0;">
                    <i data-lucide="shield-check" style="width: 20px; height: 20px; stroke-width: 2.2;"></i>
                </div>
                <div>
                    <h3 id="passwordModalTitle" style="font-size: 14.5px; font-weight: 700; color: #0F172A; margin: 0; line-height: 1.3;">
                        Keamanan Akun & Ganti Kata Sandi
                    </h3>
                    <p style="font-size: 11px; color: #64748B; margin: 2px 0 0 0; line-height: 1.3;">
                        Perbarui kata sandi akun mahasiswa Anda secara berkala.
                    </p>
                </div>
            </div>

            <!-- Close Button -->
            <button
                type="button"
                onclick="closePasswordModal()"
                title="Tutup Modal"
                style="width: 28px; height: 28px; border-radius: 6px; border: none; background: transparent; color: #94A3B8; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.15s ease;"
                onmouseenter="this.style.backgroundColor='#F1F5F9'; this.style.color='#0F172A';"
                onmouseleave="this.style.backgroundColor='transparent'; this.style.color='#94A3B8';"
            >
                <i data-lucide="x" style="width: 16px; height: 16px;"></i>
            </button>
        </div>

        <!-- Modal Form Body -->
        <form id="passwordChangeForm" onsubmit="handlePasswordSubmit(event)" style="margin: 0; display: flex; flex-direction: column;">
            <div style="padding: 18px 20px; display: flex; flex-direction: column; gap: 14px;">
                <!-- Global Error Message Box -->
                <div id="pwdGlobalError" style="display: none; padding: 8px 12px; background-color: #FEF2F2; border: 1px solid #FECACA; border-radius: 8px; font-size: 11.5px; color: #DC2626; line-height: 1.4;">
                </div>

                <!-- Input 1: Kata Sandi Saat Ini -->
                <div>
                    <label for="current_password" style="display: block; font-size: 11.5px; font-weight: 600; color: #0F172A; margin-bottom: 5px;">
                        Kata Sandi Saat Ini <span style="color: #EF4444;">*</span>
                    </label>
                    <div style="position: relative;">
                        <input
                            type="password"
                            id="current_password"
                            name="current_password"
                            required
                            autocomplete="current-password"
                            placeholder="Masukkan kata sandi lama"
                            class="pwd-modal-input"
                            oninput="clearFieldError('current_password')"
                            style="width: 100%; height: 36px; padding: 0 36px 0 12px; border-radius: 8px; border: 1px solid #CBD5E1; font-size: 12px; color: #0F172A; background-color: #FFFFFF; outline: none; box-sizing: border-box; transition: border-color 0.15s ease, box-shadow 0.15s ease;"
                            onfocus="this.style.borderColor='#2563EB'; this.style.boxShadow='0 0 0 3px rgba(37, 99, 235, 0.18)';"
                            onblur="this.style.borderColor='#CBD5E1'; this.style.boxShadow='none';"
                        />
                        <button
                            type="button"
                            onclick="togglePasswordVisibility('current_password', 'eyeCurrent')"
                            tabindex="-1"
                            style="position: absolute; right: 8px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; color: #94A3B8; padding: 2px; display: flex; align-items: center;"
                            title="Tampilkan / Sembunyikan"
                        >
                            <i id="eyeCurrent" data-lucide="eye" style="width: 15px; height: 15px;"></i>
                        </button>
                    </div>
                    <div id="err_current_password" style="display: none; font-size: 11px; color: #EF4444; margin-top: 4px; line-height: 1.3;"></div>
                </div>

                <!-- Input 2: Kata Sandi Baru -->
                <div>
                    <label for="new_password" style="display: block; font-size: 11.5px; font-weight: 600; color: #0F172A; margin-bottom: 5px;">
                        Kata Sandi Baru <span style="color: #EF4444;">*</span>
                        <span style="font-weight: 400; color: #64748B; font-size: 10.5px;">(Minimal {{ \App\Http\Controllers\ProfilePasswordController::PASSWORD_MIN_LENGTH }} karakter)</span>
                    </label>
                    <div style="position: relative;">
                        <input
                            type="password"
                            id="new_password"
                            name="new_password"
                            required
                            minlength="{{ \App\Http\Controllers\ProfilePasswordController::PASSWORD_MIN_LENGTH }}"
                            autocomplete="new-password"
                            placeholder="Masukkan kata sandi baru"
                            class="pwd-modal-input"
                            oninput="clearFieldError('new_password')"
                            style="width: 100%; height: 36px; padding: 0 36px 0 12px; border-radius: 8px; border: 1px solid #CBD5E1; font-size: 12px; color: #0F172A; background-color: #FFFFFF; outline: none; box-sizing: border-box; transition: border-color 0.15s ease, box-shadow 0.15s ease;"
                            onfocus="this.style.borderColor='#2563EB'; this.style.boxShadow='0 0 0 3px rgba(37, 99, 235, 0.18)';"
                            onblur="this.style.borderColor='#CBD5E1'; this.style.boxShadow='none';"
                        />
                        <button
                            type="button"
                            onclick="togglePasswordVisibility('new_password', 'eyeNew')"
                            tabindex="-1"
                            style="position: absolute; right: 8px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; color: #94A3B8; padding: 2px; display: flex; align-items: center;"
                            title="Tampilkan / Sembunyikan"
                        >
                            <i id="eyeNew" data-lucide="eye" style="width: 15px; height: 15px;"></i>
                        </button>
                    </div>
                    <div id="err_new_password" style="display: none; font-size: 11px; color: #EF4444; margin-top: 4px; line-height: 1.3;"></div>
                </div>

                <!-- Input 3: Konfirmasi Kata Sandi Baru -->
                <div>
                    <label for="new_password_confirmation" style="display: block; font-size: 11.5px; font-weight: 600; color: #0F172A; margin-bottom: 5px;">
                        Konfirmasi Kata Sandi Baru <span style="color: #EF4444;">*</span>
                    </label>
                    <div style="position: relative;">
                        <input
                            type="password"
                            id="new_password_confirmation"
                            name="new_password_confirmation"
                            required
                            minlength="{{ \App\Http\Controllers\ProfilePasswordController::PASSWORD_MIN_LENGTH }}"
                            autocomplete="new-password"
                            placeholder="Ulangi kata sandi baru"
                            class="pwd-modal-input"
                            oninput="clearFieldError('new_password_confirmation')"
                            style="width: 100%; height: 36px; padding: 0 36px 0 12px; border-radius: 8px; border: 1px solid #CBD5E1; font-size: 12px; color: #0F172A; background-color: #FFFFFF; outline: none; box-sizing: border-box; transition: border-color 0.15s ease, box-shadow 0.15s ease;"
                            onfocus="this.style.borderColor='#2563EB'; this.style.boxShadow='0 0 0 3px rgba(37, 99, 235, 0.18)';"
                            onblur="this.style.borderColor='#CBD5E1'; this.style.boxShadow='none';"
                        />
                        <button
                            type="button"
                            onclick="togglePasswordVisibility('new_password_confirmation', 'eyeConfirm')"
                            tabindex="-1"
                            style="position: absolute; right: 8px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; color: #94A3B8; padding: 2px; display: flex; align-items: center;"
                            title="Tampilkan / Sembunyikan"
                        >
                            <i id="eyeConfirm" data-lucide="eye" style="width: 15px; height: 15px;"></i>
                        </button>
                    </div>
                    <div id="err_new_password_confirmation" style="display: none; font-size: 11px; color: #EF4444; margin-top: 4px; line-height: 1.3;"></div>
                </div>
            </div>

            <!-- Modal Footer Buttons -->
            <div style="padding: 14px 20px; background-color: #F8FAFC; border-top: 1px solid #F1F5F9; display: flex; align-items: center; justify-content: flex-end; gap: 8px;">
                <button
                    type="button"
                    onclick="closePasswordModal()"
                    id="pwdCancelBtn"
                    style="padding: 7px 14px; border-radius: 8px; border: 1px solid #CBD5E1; background: #FFFFFF; color: #475569; font-size: 12px; font-weight: 600; cursor: pointer; transition: all 0.15s ease;"
                    onmouseenter="this.style.backgroundColor='#F1F5F9'; this.style.borderColor='#94A3B8';"
                    onmouseleave="this.style.backgroundColor='#FFFFFF'; this.style.borderColor='#CBD5E1';"
                >
                    Batal
                </button>

                <button
                    type="submit"
                    id="pwdSubmitBtn"
                    style="padding: 7px 16px; border-radius: 8px; border: none; background-color: #2563EB; color: #FFFFFF; font-size: 12px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 2px 6px rgba(37, 99, 235, 0.25); transition: background-color 0.15s ease;"
                    onmouseenter="if(!this.disabled) this.style.backgroundColor='#1D4ED8';"
                    onmouseleave="if(!this.disabled) this.style.backgroundColor='#2563EB';"
                >
                    <span id="pwdSubmitSpinner" style="display: none; width: 13px; height: 13px; border: 2px solid #FFFFFF; border-top-color: transparent; border-radius: 50%; animation: pwdSpin 0.7s linear infinite;"></span>
                    <i id="pwdSubmitIcon" data-lucide="check" style="width: 14px; height: 14px; stroke-width: 2.5;"></i>
                    <span id="pwdSubmitText">Simpan Kata Sandi Baru</span>
                </button>
            </div>
        </form>
    </div>
</div>

<style>
    @keyframes pwdSpin {
        to { transform: rotate(360deg); }
    }
</style>

<script>
    function openPasswordModal() {
        const overlay = document.getElementById('passwordChangeModalOverlay');
        const card = document.getElementById('passwordChangeModalCard');
        if (!overlay || !card) return;

        resetPasswordForm();

        overlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';

        setTimeout(() => {
            overlay.style.opacity = '1';
            card.style.transform = 'scale(1)';
            const firstInput = document.getElementById('current_password');
            if (firstInput) firstInput.focus();
        }, 10);

        if (window.lucide && typeof window.lucide.createIcons === 'function') {
            window.lucide.createIcons();
        }
    }

    function closePasswordModal() {
        const overlay = document.getElementById('passwordChangeModalOverlay');
        const card = document.getElementById('passwordChangeModalCard');
        if (!overlay || !card) return;

        overlay.style.opacity = '0';
        card.style.transform = 'scale(0.95)';

        setTimeout(() => {
            overlay.style.display = 'none';
            document.body.style.overflow = '';
            resetPasswordForm();
        }, 200);
    }

    function handleModalBackdropClick(e) {
        if (e.target.id === 'passwordChangeModalOverlay') {
            closePasswordModal();
        }
    }

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const overlay = document.getElementById('passwordChangeModalOverlay');
            if (overlay && overlay.style.display === 'flex') {
                closePasswordModal();
            }
        }
    });

    function togglePasswordVisibility(inputId, iconId) {
        const input = document.getElementById(inputId);
        const icon = document.getElementById(iconId);
        if (!input || !icon) return;

        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        icon.setAttribute('data-lucide', isPassword ? 'eye-off' : 'eye');

        if (window.lucide && typeof window.lucide.createIcons === 'function') {
            window.lucide.createIcons();
        }
    }

    function clearFieldError(fieldName) {
        const errEl = document.getElementById('err_' + fieldName);
        if (errEl) {
            errEl.style.display = 'none';
            errEl.textContent = '';
        }
        const globalErr = document.getElementById('pwdGlobalError');
        if (globalErr) {
            globalErr.style.display = 'none';
            globalErr.textContent = '';
        }
    }

    function resetPasswordForm() {
        const form = document.getElementById('passwordChangeForm');
        if (form) form.reset();

        ['current_password', 'new_password', 'new_password_confirmation'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.type = 'password';
            clearFieldError(id);
        });

        const icons = [
            { id: 'eyeCurrent', attr: 'eye' },
            { id: 'eyeNew', attr: 'eye' },
            { id: 'eyeConfirm', attr: 'eye' }
        ];
        icons.forEach(i => {
            const el = document.getElementById(i.id);
            if (el) el.setAttribute('data-lucide', i.attr);
        });

        const submitBtn = document.getElementById('pwdSubmitBtn');
        const spinner = document.getElementById('pwdSubmitSpinner');
        const icon = document.getElementById('pwdSubmitIcon');
        const text = document.getElementById('pwdSubmitText');
        const cancelBtn = document.getElementById('pwdCancelBtn');

        if (submitBtn) submitBtn.disabled = false;
        if (cancelBtn) cancelBtn.disabled = false;
        if (spinner) spinner.style.display = 'none';
        if (icon) icon.style.display = 'inline-block';
        if (text) text.textContent = 'Simpan Kata Sandi Baru';

        if (window.lucide && typeof window.lucide.createIcons === 'function') {
            window.lucide.createIcons();
        }
    }

    function setFormLoading(isLoading) {
        const submitBtn = document.getElementById('pwdSubmitBtn');
        const spinner = document.getElementById('pwdSubmitSpinner');
        const icon = document.getElementById('pwdSubmitIcon');
        const text = document.getElementById('pwdSubmitText');
        const cancelBtn = document.getElementById('pwdCancelBtn');

        if (submitBtn) submitBtn.disabled = isLoading;
        if (cancelBtn) cancelBtn.disabled = isLoading;
        if (spinner) spinner.style.display = isLoading ? 'inline-block' : 'none';
        if (icon) icon.style.display = isLoading ? 'none' : 'inline-block';
        if (text) text.textContent = isLoading ? 'Menyimpan...' : 'Simpan Kata Sandi Baru';
    }

    async function handlePasswordSubmit(e) {
        e.preventDefault();

        const currentPassword = document.getElementById('current_password')?.value || '';
        const newPassword = document.getElementById('new_password')?.value || '';
        const newPasswordConfirmation = document.getElementById('new_password_confirmation')?.value || '';

        const minLength = {{ \App\Http\Controllers\ProfilePasswordController::PASSWORD_MIN_LENGTH }};

        // Client-side quick validations
        if (newPassword.length < minLength) {
            const errEl = document.getElementById('err_new_password');
            if (errEl) {
                errEl.textContent = `Kata sandi baru minimal ${minLength} karakter.`;
                errEl.style.display = 'block';
            }
            return;
        }

        if (newPassword !== newPasswordConfirmation) {
            const errEl = document.getElementById('err_new_password_confirmation');
            if (errEl) {
                errEl.textContent = 'Konfirmasi kata sandi tidak cocok dengan kata sandi baru.';
                errEl.style.display = 'block';
            }
            return;
        }

        if (currentPassword === newPassword) {
            const errEl = document.getElementById('err_new_password');
            if (errEl) {
                errEl.textContent = 'Kata sandi baru tidak boleh sama dengan kata sandi lama.';
                errEl.style.display = 'block';
            }
            return;
        }

        const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content')
            || '{{ csrf_token() }}';

        setFormLoading(true);

        try {
            const response = await fetch('{{ route('profile.change-password') }}', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': csrfToken,
                    'X-Requested-With': 'XMLHttpRequest'
                },
                body: JSON.stringify({
                    current_password: currentPassword,
                    new_password: newPassword,
                    new_password_confirmation: newPasswordConfirmation
                })
            });

            const data = await response.json();

            if (response.ok && data.success) {
                closePasswordModal();

                // Trigger Livewire toast if available
                if (window.Livewire && typeof Livewire.dispatch === 'function') {
                    // Try dispatching or calling Livewire component method
                    const lwComponent = Livewire.find(document.querySelector('[wire\\:id]')?.getAttribute('wire:id'));
                    if (lwComponent && typeof lwComponent.call === 'function') {
                        lwComponent.call('showToast', data.message || 'Kata sandi berhasil diperbarui.');
                    } else {
                        showFloatingSuccessToast(data.message || 'Kata sandi berhasil diperbarui.');
                    }
                } else {
                    showFloatingSuccessToast(data.message || 'Kata sandi berhasil diperbarui.');
                }
            } else if (response.status === 422) {
                // Validation errors from server
                if (data.errors) {
                    for (const [key, msgs] of Object.entries(data.errors)) {
                        const errEl = document.getElementById('err_' + key);
                        if (errEl && msgs && msgs.length > 0) {
                            errEl.textContent = msgs[0];
                            errEl.style.display = 'block';
                        }
                    }
                } else if (data.message) {
                    const globalErr = document.getElementById('pwdGlobalError');
                    if (globalErr) {
                        globalErr.textContent = data.message;
                        globalErr.style.display = 'block';
                    }
                }
            } else if (response.status === 429) {
                const globalErr = document.getElementById('pwdGlobalError');
                if (globalErr) {
                    globalErr.textContent = 'Terlalu banyak percobaan. Harap tunggu beberapa saat lagi.';
                    globalErr.style.display = 'block';
                }
            } else {
                const globalErr = document.getElementById('pwdGlobalError');
                if (globalErr) {
                    globalErr.textContent = data.message || 'Terjadi kesalahan sistem saat memperbarui kata sandi.';
                    globalErr.style.display = 'block';
                }
            }
        } catch (err) {
            const globalErr = document.getElementById('pwdGlobalError');
            if (globalErr) {
                globalErr.textContent = 'Koneksi ke server gagal. Pastikan jaringan Anda terhubung.';
                globalErr.style.display = 'block';
            }
        } finally {
            setFormLoading(false);
        }
    }

    function showFloatingSuccessToast(msg) {
        let toast = document.getElementById('pwdSuccessToast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'pwdSuccessToast';
            toast.style.cssText = 'position: fixed; bottom: 24px; right: 24px; z-index: 10000; background: #16A34A; color: #FFFFFF; padding: 12px 20px; border-radius: 10px; font-size: 13px; font-weight: 600; box-shadow: 0 10px 25px rgba(0,0,0,0.2); display: flex; align-items: center; gap: 8px; transition: opacity 0.3s ease; opacity: 0;';
            toast.innerHTML = '<i data-lucide="check-circle" style="width: 16px; height: 16px;"></i><span>' + msg + '</span>';
            document.body.appendChild(toast);
        } else {
            toast.querySelector('span').textContent = msg;
        }

        toast.style.opacity = '1';
        if (window.lucide && typeof window.lucide.createIcons === 'function') {
            window.lucide.createIcons();
        }

        setTimeout(() => {
            toast.style.opacity = '0';
        }, 4000);
    }
</script>
