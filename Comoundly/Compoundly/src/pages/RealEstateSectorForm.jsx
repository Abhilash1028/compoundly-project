import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Card,
  Container,
  Grid,
  TextField,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
// import { useNavigate } from 'react-router-dom';

const RealEstateSectorForm = () => {
  // const navigate = useNavigate();
  const [formData, setFormData] = useState({
    disclosure: '',
    directExposure: '',
    residentialMortgages: '0.00',
    residentialUnderLimit: '0.00',
    residentialAboveLimit: '0.00',
    commercialRealEstate: '0.00',
    investmentsMBS: '0.00',
    indirectExposure: '',
    fundNonFundBased: '0.00',
    fundBased: '0.00',
    nonFundBased: '0.00',
    totalExposure: '0.00'
  });
  const [successModal, setSuccessModal] = useState(false);

  // Validation function
  const validateAmount = (value, fieldName) => {
    let amt = String(value);
    
    // Remove leading zeros unless it's just "0"
    if (amt !== '0' && amt !== '0.00') {
      amt = amt.replace(/^0+/, '');
    }
    
    // Check for spaces
    if (amt.match(/\s/g)) {
      alert("Space is not allowed");
      return { isValid: false, value: '' };
    }
    
    // Check if numeric
    if (isNaN(amt) && amt !== '') {
      alert("Please enter Numeric Value only");
      return { isValid: false, value: '' };
    }
    
    // Check format (max 15 digits, 2 decimal places)
    const decimalRegex = /^(?:\-?\d{1,15}\.\d{1,2}|\-?\d{1,15})$/;
    if (!decimalRegex.test(amt) && amt !== '') {
      alert("Amount is not allowed more than 15 digits and two decimal digits.");
      return { isValid: false, value: '' };
    }
    
    // Format decimal places
    if (amt !== '') {
      const dotIndex = amt.indexOf('.');
      if (dotIndex === -1) {
        amt = amt + '.00';
      } else if (amt.length === dotIndex + 2) {
        amt = amt + '0';
      }
    } else {
      amt = '0.00';
    }
    
    return { isValid: true, value: amt };
  };

  // Handle field changes
  const handleChange = (field, value) => {
    if (['residentialMortgages', 'commercialRealEstate', 'investmentsMBS', 
         'fundBased', 'nonFundBased'].includes(field)) {
      const validation = validateAmount(value, field);
      if (!validation.isValid) return;
      
      setFormData(prev => ({
        ...prev,
        [field]: validation.value
      }), () => {
        if (['fundBased', 'nonFundBased'].includes(field)) {
          calculateFundNonFund();
        }
        calculateTotalExposure();
      });
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  // Calculate fund and non-fund based total
  const calculateFundNonFund = () => {
    const total = 
      parseFloat(formData.fundBased || 0) + 
      parseFloat(formData.nonFundBased || 0);
    
    setFormData(prev => ({
      ...prev,
      fundNonFundBased: total.toFixed(2)
    }));
  };

  // Calculate total exposure
  const calculateTotalExposure = () => {
    const total = 
      parseFloat(formData.residentialMortgages || 0) +
      parseFloat(formData.commercialRealEstate || 0) +
      parseFloat(formData.investmentsMBS || 0) +
      parseFloat(formData.fundNonFundBased || 0);
    
    setFormData(prev => ({
      ...prev,
      totalExposure: total.toFixed(2)
    }));
  };

  // Handle form submission
  const handleSubmit = () => {
    // Here you would typically call an API to submit the data
    console.log('Form submitted:', formData);
    setSuccessModal(true);
  };

  // Handle modal close
  const handleModalClose = () => {
    setSuccessModal(false);
    // navigate(-1); // Go back to previous page
  };

  return (
    <Box sx={{ backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <Container maxWidth="lg">
        {/* Header Section */}
        <Box sx={{ 
          backgroundImage: 'url(assets/img/bg2.jpeg)',
          backgroundSize: 'cover',
          padding: 4,
          marginBottom: 4,
          borderRadius: 1
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: 2 }}>
            <Button 
              variant="contained" 
              color="primary" 
              sx={{ minWidth: 40, padding: 1, marginRight: 2 }}
              // onClick={() => navigate(-1)}
            >
              ←
            </Button>
            <Typography variant="h4" sx={{ color: 'white' }}>
              FR Return - Exposure to Real Estate Sector
            </Typography>
          </Box>
        </Box>

        {/* Main Form Content */}
        <Card sx={{ padding: 3, marginBottom: 3 }}>
          <Grid container spacing={3}>
            {/* Section Header */}
            <Grid item xs={12} sx={{ backgroundColor: '#b9def0', padding: 2 }}>
              <Grid container>
                <Grid item xs={6}>
                  <Typography variant="h6" align="center">Particulars</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="h6" align="center">Current Year</Typography>
                </Grid>
              </Grid>
            </Grid>

            {/* Disclosure */}
            <Grid item xs={12}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Disclosure relating to exposures
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={3}
                value={formData.disclosure}
                onChange={(e) => handleChange('disclosure', e.target.value)}
                variant="outlined"
              />
            </Grid>

            {/* Exposure to real estate sector */}
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                Exposure to real estate sector
              </Typography>
            </Grid>

            {/* Direct Exposure */}
            <Grid item xs={12}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                i) Direct exposure
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={2}
                value={formData.directExposure}
                onChange={(e) => handleChange('directExposure', e.target.value)}
                variant="outlined"
              />
            </Grid>

            {/* Residential Mortgages */}
            <Grid item xs={12}>
              <Typography variant="h6" color="textSecondary" gutterBottom>
                a) Residential Mortgages –
              </Typography>
              <Typography variant="body2" sx={{ marginLeft: 2, marginBottom: 2 }}>
                Lending fully secured by mortgages on residential property that is or will be occupied by
                the borrower or that is rented; (Individual housing loans eligible for inclusion in
                priority sector advances may be shown separately)
              </Typography>
              
              <Grid container spacing={2} sx={{ marginLeft: 4 }}>
                <Grid item xs={8}>
                  <Typography>Residential Mortgages</Typography>
                </Grid>
                <Grid item xs={4}>
                  <TextField
                    fullWidth
                    value={formData.residentialMortgages}
                    onChange={(e) => handleChange('residentialMortgages', e.target.value)}
                    onBlur={() => calculateTotalExposure()}
                    inputProps={{ style: { textAlign: 'right' } }}
                  />
                </Grid>

                <Grid item xs={8}>
                  <Typography>Residential Mortgages under Prescribed Limit</Typography>
                </Grid>
                <Grid item xs={4}>
                  <TextField
                    fullWidth
                    value={formData.residentialUnderLimit}
                    onChange={(e) => handleChange('residentialUnderLimit', e.target.value)}
                    inputProps={{ style: { textAlign: 'right' } }}
                  />
                </Grid>

                <Grid item xs={8}>
                  <Typography>Residential Mortgages above Prescribed Limit</Typography>
                </Grid>
                <Grid item xs={4}>
                  <TextField
                    fullWidth
                    value={formData.residentialAboveLimit}
                    onChange={(e) => handleChange('residentialAboveLimit', e.target.value)}
                    inputProps={{ style: { textAlign: 'right' } }}
                  />
                </Grid>
              </Grid>
            </Grid>

            {/* Commercial Real Estate */}
            <Grid item xs={12}>
              <Typography variant="h6" color="textSecondary" gutterBottom>
                b) Lending secured by mortgages on commercial real estates
              </Typography>
              <Typography variant="body2" sx={{ marginLeft: 2, marginBottom: 2 }}>
                (office buildings, retail space, multi-purpose commercial premises, multi-family residential
                buildings, multi-tenanted commercial premises, industrial or warehouse space, hotels,
                land acquisition, development and construction, etc.). Exposure would also include non-fund
                based (NFB) limits.
              </Typography>
              
              <Grid container spacing={2}>
                <Grid item xs={8}></Grid>
                <Grid item xs={4}>
                  <TextField
                    fullWidth
                    value={formData.commercialRealEstate}
                    onChange={(e) => handleChange('commercialRealEstate', e.target.value)}
                    onBlur={() => calculateTotalExposure()}
                    inputProps={{ style: { textAlign: 'right' } }}
                  />
                </Grid>
              </Grid>
            </Grid>

            {/* Investments */}
            <Grid item xs={12}>
              <Typography variant="h6" color="textSecondary" gutterBottom>
                c) Investments in Mortgage Backed Securities (MBS) and other securitised exposures–
              </Typography>
              <Typography variant="body2" sx={{ marginLeft: 4, marginBottom: 1 }}>
                a. Residential
              </Typography>
              <Typography variant="body2" sx={{ marginLeft: 4 }}>
                b. Commercial Real Estate
              </Typography>
              
              <Grid container spacing={2}>
                <Grid item xs={8}></Grid>
                <Grid item xs={4}>
                  <TextField
                    fullWidth
                    value={formData.investmentsMBS}
                    onChange={(e) => handleChange('investmentsMBS', e.target.value)}
                    onBlur={() => calculateTotalExposure()}
                    inputProps={{ style: { textAlign: 'right' } }}
                  />
                </Grid>
              </Grid>
            </Grid>

            {/* Indirect Exposure */}
            <Grid item xs={12}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                ii) Indirect Exposure
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={2}
                value={formData.indirectExposure}
                onChange={(e) => handleChange('indirectExposure', e.target.value)}
                variant="outlined"
              />
            </Grid>

            {/* Fund and non-fund based */}
            <Grid item xs={12}>
              <Grid container spacing={2}>
                <Grid item xs={8}>
                  <Typography>Fund and non-fund based indirect exposure</Typography>
                </Grid>
                <Grid item xs={4}>
                  <TextField
                    fullWidth
                    value={formData.fundNonFundBased}
                    disabled
                    inputProps={{ style: { textAlign: 'right' } }}
                  />
                </Grid>

                <Grid item xs={8}>
                  <Typography>Fund based indirect exposure</Typography>
                </Grid>
                <Grid item xs={4}>
                  <TextField
                    fullWidth
                    value={formData.fundBased}
                    onChange={(e) => handleChange('fundBased', e.target.value)}
                    onBlur={() => {
                      calculateFundNonFund();
                      calculateTotalExposure();
                    }}
                    inputProps={{ style: { textAlign: 'right' } }}
                  />
                </Grid>

                <Grid item xs={8}>
                  <Typography>Non-fund based indirect exposure</Typography>
                </Grid>
                <Grid item xs={4}>
                  <TextField
                    fullWidth
                    value={formData.nonFundBased}
                    onChange={(e) => handleChange('nonFundBased', e.target.value)}
                    onBlur={() => {
                      calculateFundNonFund();
                      calculateTotalExposure();
                    }}
                    inputProps={{ style: { textAlign: 'right' } }}
                  />
                </Grid>
              </Grid>
            </Grid>

            {/* Total Exposure */}
            <Grid item xs={12}>
              <Grid container spacing={2}>
                <Grid item xs={8}>
                  <Typography variant="h6" fontWeight="bold">
                    Total exposure to real estate sector
                  </Typography>
                </Grid>
                <Grid item xs={4}>
                  <TextField
                    fullWidth
                    value={formData.totalExposure}
                    disabled
                    inputProps={{ style: { textAlign: 'right' } }}
                  />
                </Grid>
              </Grid>
            </Grid>

            {/* Submit Button */}
            <Grid item xs={12} sx={{ textAlign: 'center', marginTop: 3 }}>
              <Button 
                variant="contained" 
                color="success" 
                size="large"
                onClick={handleSubmit}
              >
                Complete
              </Button>
            </Grid>
          </Grid>
        </Card>
      </Container>

      {/* Success Modal */}
      <Dialog open={successModal} onClose={handleModalClose}>
        <DialogTitle>Success!</DialogTitle>
        <DialogContent>
          <Typography>Report has been submitted successfully!</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleModalClose} color="primary">
            Continue
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default RealEstateSectorForm;