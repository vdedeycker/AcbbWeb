 $(document).ready(function() {
    $('#contact_form').bootstrapValidator({
        // To use feedback icons, ensure that you use Bootstrap v3.1.0 or later
        feedbackIcons: {
            valid: 'glyphicon glyphicon-ok',
            invalid: 'glyphicon glyphicon-remove',
            validating: 'glyphicon glyphicon-refresh'
        },
        fields: {
            first_name: {
                validators: {
                        stringLength: {
                        min: 2,
                    },
                        notEmpty: {
                        message: 'Veuillez compléter votre nom!'
                    }
                }
            },
             last_name: {
                validators: {
                     stringLength: {
                        min: 2,
                    },
                    notEmpty: {
                        message: 'Veuillez compléter votre prénom!'
                    }
                }
            },
			objet: {
                validators: {
                    notEmpty: {
                        message: 'Veuillez compléter un objet pour votre demande!'
                    }
                }
            },    
            email: {
                validators: {
                    notEmpty: {
                        message: 'Veuillez compléter votre adresse email!'
                    },
                    emailAddress: {
                        message: 'Veuillez introduire une adresse email valide!'
                    }
                }
            },            
            comment: {
                validators: {                      
                    notEmpty: {
                        message: 'Veuillez compléter le détail de votre demande!'
                    }
                    }
                }
            }
        })
        .on('success.form.bv', function(e) {
            $('#success_message').slideDown({ opacity: "show" }, "slow") // Do something ...
                $('#contact_form').data('bootstrapValidator').resetForm();

            // Prevent form submission
            e.preventDefault();

            // Get the form instance
            var $form = $(e.target);

            // Get the BootstrapValidator instance
            var bv = $form.data('bootstrapValidator');

            // Use Ajax to submit form data
            $.post($form.attr('action'), $form.serialize(), function(result) {
                console.log(result);
            }, 'json');
        });
});
